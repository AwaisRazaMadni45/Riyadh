import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import { applySettings, clearSampleDefaults, settingsSignature } from '../data/business';
import { RECENT_WORK } from '../data/recentWork';
import { REVIEWS } from '../data/reviews';
import { API_ENABLED, apiRequest } from '../lib/api';
import { normalizeProduct, normalizeReview, normalizeWork } from '../lib/normalize';

const SiteDataContext = createContext(null);

if (API_ENABLED) clearSampleDefaults();

const initialState = API_ENABLED
  ? { live: true, status: 'loading', products: [], work: [], reviews: [], failed: {} }
  : { live: false, status: 'ready', products: PRODUCTS, work: RECENT_WORK, reviews: REVIEWS, failed: {} };

export function SiteDataProvider({ children }) {
  const [state, setState] = useState(initialState);
  const [version, setVersion] = useState(0);
  const appliedSignature = useRef(settingsSignature());

  const load = useCallback(async () => {
    setState((current) => ({ ...current, status: 'loading', failed: {} }));

    const [settings, products, gallery, reviews] = await Promise.allSettled([
      apiRequest('/api/settings'),
      apiRequest('/api/products'),
      apiRequest('/api/gallery'),
      apiRequest('/api/reviews'),
    ]);

    if (settings.status === 'fulfilled') {
      const signature = applySettings(settings.value);
      if (signature !== appliedSignature.current) {
        appliedSignature.current = signature;
        setVersion((v) => v + 1);
      }
    }

    setState({
      live: true,
      status: 'ready',
      products: products.status === 'fulfilled' ? products.value.map(normalizeProduct) : [],
      work: gallery.status === 'fulfilled' ? gallery.value.map(normalizeWork) : [],
      reviews: reviews.status === 'fulfilled' ? reviews.value.map(normalizeReview) : [],
      failed: {
        products: products.status === 'rejected',
        work: gallery.status === 'rejected',
        reviews: reviews.status === 'rejected',
      },
    });
  }, []);

  useEffect(() => {
    if (!API_ENABLED) return;
    load();

    // Refresh public data after an admin save in this tab or when returning
    // to a tab that was already open while the admin made changes elsewhere.
    const refresh = () => load();
    const onVisibility = () => {
      if (document.visibilityState === 'visible') load();
    };
    window.addEventListener('site-data:refresh', refresh);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('site-data:refresh', refresh);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [load]);

  const value = useMemo(() => ({ ...state, version, reload: load }), [state, version, load]);

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData() {
  const context = useContext(SiteDataContext);
  if (!context) throw new Error('useSiteData must be used within SiteDataProvider');
  return context;
}
