import {
  ExternalLink,
  Globe,
  Image,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  PackageSearch,
  Receipt,
  Settings,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { API_ENABLED, apiRequest } from '../lib/api';
import { adminApi, clearToken, getToken } from './api';
import { AdminContext } from './context';
import { AdminI18nProvider, useAdminI18n } from './i18n';
import { DashboardPage } from './pages/DashboardPage';
import { GalleryAdminPage } from './pages/GalleryPage';
import { LoginPage } from './pages/LoginPage';
import { ProductFormPage } from './pages/ProductFormPage';
import { ProductsListPage } from './pages/ProductsPage';
import { RequestsPage } from './pages/RequestsPage';
import { ReviewsAdminPage } from './pages/ReviewsPage';
import { SalesPage } from './pages/SalesPage';
import { SettingsPage } from './pages/SettingsPage';
import { Button, LoadError, Spinner, Toasts } from './ui';

const NAV = [
  { path: '/admin', key: 'nav.dashboard', icon: LayoutDashboard, exact: true },
  { path: '/admin/products', key: 'nav.products', icon: PackageSearch },
  { path: '/admin/gallery', key: 'nav.gallery', icon: Image },
  { path: '/admin/reviews', key: 'nav.reviews', icon: MessageSquareQuote },
  { path: '/admin/requests', key: 'nav.requests', icon: Inbox, badge: true },
  { path: '/admin/sales', key: 'nav.sales', icon: Receipt },
  { path: '/admin/settings', key: 'nav.settings', icon: Settings },
];

const AUTH_CODES = ['TOKEN_EXPIRED', 'UNAUTHORIZED'];

function Router({ pathname }) {
  const clean = pathname.replace(/\/+$/, '') || '/admin';
  if (clean === '/admin') return <DashboardPage />;
  if (clean === '/admin/products') return <ProductsListPage />;
  if (clean === '/admin/products/new') return <ProductFormPage />;
  if (clean.startsWith('/admin/products/')) return <ProductFormPage id={clean.split('/')[3]} />;
  if (clean === '/admin/gallery') return <GalleryAdminPage />;
  if (clean === '/admin/reviews') return <ReviewsAdminPage />;
  if (clean === '/admin/requests') return <RequestsPage />;
  if (clean === '/admin/sales') return <SalesPage />;
  if (clean === '/admin/settings') return <SettingsPage />;
  return <DashboardPage />;
}

function AdminShell() {
  const { t, lang, dir, errorText, toggleLang } = useAdminI18n();
  const [admin, setAdmin] = useState(null);
  const [checking, setChecking] = useState(Boolean(getToken()));
  const [bootError, setBootError] = useState(null);
  const [notice, setNotice] = useState('');
  const [location, setLocation] = useState({ pathname: window.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const [toasts, setToasts] = useState([]);
  const [newCount, setNewCount] = useState(0);

  useEffect(() => {
    document.title = `${t('appName')} | ${t('brand')}`;
    let robots = document.head.querySelector('meta[name="robots"]');
    if (!robots) {
      robots = document.createElement('meta');
      robots.setAttribute('name', 'robots');
      document.head.appendChild(robots);
    }
    robots.setAttribute('content', 'noindex, nofollow');
  }, [t]);

  useEffect(() => {
    const onPop = () => setLocation({ pathname: window.location.pathname });
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((url) => {
    window.history.pushState({}, '', url);
    setLocation({ pathname: window.location.pathname });
    setMenuOpen(false);
    window.scrollTo({ top: 0 });
  }, []);

  const toast = useCallback((text, tone = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((items) => [...items.slice(-2), { id, text, tone }]);
    setTimeout(() => setToasts((items) => items.filter((item) => item.id !== id)), 5000);
  }, []);

  const logout = useCallback((message = '') => {
    clearToken();
    setAdmin(null);
    setNotice(typeof message === 'string' ? message : '');
    window.history.replaceState({}, '', '/admin');
    setLocation({ pathname: '/admin' });
  }, []);

  const handleError = useCallback(
    (error) => {
      if (AUTH_CODES.includes(error?.code)) {
        logout(errorText(error));
        return;
      }
      toast(errorText(error), 'error');
    },
    [errorText, logout, toast]
  );

  const refreshCounts = useCallback(() => {
    adminApi('/api/contact?limit=1')
      .then((result) => setNewCount(result.newCount || 0))
      .catch(() => {});
  }, []);

  const verify = useCallback(() => {
    if (!API_ENABLED || !getToken()) {
      setChecking(false);
      return;
    }
    setChecking(true);
    setBootError(null);
    adminApi('/api/admin/me')
      .then((result) => setAdmin(result))
      .catch((error) => {
        if (error.status === 401) clearToken();
        else setBootError(error);
      })
      .finally(() => setChecking(false));
  }, []);

  useEffect(verify, [verify]);
  useEffect(() => {
    if (admin) refreshCounts();
  }, [admin, location.pathname, refreshCounts]);

  if (checking) {
    return (
      <div dir={dir} className="min-h-screen bg-[#F6F3EE]">
        <Spinner />
      </div>
    );
  }

  if (bootError) {
    return (
      <div dir={dir} className="min-h-screen bg-[#F6F3EE] p-6 flex items-center justify-center">
        <div className="w-full max-w-md">
          <LoadError error={bootError} onRetry={verify} />
        </div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div dir={dir} lang={lang} className="font-cairo">
        <LoginPage
          notice={notice}
          onLoggedIn={(result) => {
            setNotice('');
            setAdmin(result);
          }}
        />
      </div>
    );
  }

  const isActive = (item) =>
    item.exact ? location.pathname.replace(/\/+$/, '') === item.path : location.pathname.startsWith(item.path);

  const nav = (
    <nav aria-label={t('menu')} className="flex flex-col gap-1.5">
      {NAV.map((item) => {
        const active = isActive(item);
        return (
          <a
            key={item.path}
            href={item.path}
            aria-current={active ? 'page' : undefined}
            onClick={(event) => {
              event.preventDefault();
              navigate(item.path);
            }}
            className={`min-h-[46px] flex items-center gap-3 px-4 rounded-xl text-sm font-extrabold transition-colors ${
              active ? 'bg-[#C5A059] text-[#171513]' : 'text-[#EAD8B3] hover:bg-[#2A2622]'
            }`}
          >
            <item.icon className="w-5 h-5 shrink-0" />
            <span className="flex-1">{t(item.key)}</span>
            {item.badge && newCount > 0 && (
              <span className="min-w-[24px] h-6 px-1.5 rounded-full bg-[#B42318] text-white text-xs font-extrabold inline-flex items-center justify-center">
                {newCount}
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );

  return (
    <AdminContext.Provider value={{ admin, navigate, toast, handleError, logout, refreshCounts }}>
      <div dir={dir} lang={lang} className="min-h-screen bg-[#F6F3EE] text-[#1A1816] font-cairo lg:flex">
        <aside className="hidden lg:flex lg:flex-col lg:w-64 shrink-0 bg-[#171513] p-4 gap-6 sticky top-0 h-screen">
          <div className="px-2 pt-2">
            <p className="text-xs font-bold text-[#C5A059]">{t('appName')}</p>
            <p className="text-lg font-extrabold text-white">{t('brand')}</p>
          </div>
          {nav}
        </aside>

        <div className="flex-1 min-w-0 flex flex-col">
          <header className="sticky top-0 z-40 bg-[#171513] text-white flex items-center justify-between gap-3 px-4 py-2.5">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('menu')}
              className="lg:hidden w-11 h-11 rounded-xl border border-[#C5A059]/60 inline-flex items-center justify-center cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <p className="font-extrabold lg:hidden truncate">{t('brand')}</p>
            <div className="flex items-center gap-2 ms-auto">
              <a
                href="/"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex min-h-[44px] items-center gap-1.5 px-3 rounded-xl text-sm font-bold text-[#EAD8B3] hover:bg-[#2A2622]"
              >
                <ExternalLink className="w-4 h-4" />
                {t('viewSite')}
              </a>
              <button
                type="button"
                onClick={toggleLang}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-xl bg-[#C5A059] text-[#171513] text-sm font-extrabold cursor-pointer"
              >
                <Globe className="w-4 h-4" />
                {t('switchLang')}
              </button>
              <button
                type="button"
                onClick={() => logout()}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-3 rounded-xl border border-[#EAD8B3]/40 text-sm font-bold cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">{t('logout')}</span>
              </button>
            </div>
          </header>

          <main className="flex-1 w-full max-w-5xl mx-auto p-4 sm:p-6 pb-24">
            <Router pathname={location.pathname} />
          </main>
        </div>

        {menuOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-[#171513]/70" onClick={() => setMenuOpen(false)}>
            <div
              className="w-72 max-w-[85%] h-full bg-[#171513] p-4 space-y-4 overflow-y-auto"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="text-lg font-extrabold text-white">{t('brand')}</p>
                <Button variant="ghost" className="!px-3" aria-label={t('cancel')} onClick={() => setMenuOpen(false)}>
                  <X className="w-5 h-5" />
                </Button>
              </div>
              {nav}
            </div>
          </div>
        )}

        <Toasts items={toasts} onDismiss={(id) => setToasts((items) => items.filter((item) => item.id !== id))} />
      </div>
    </AdminContext.Provider>
  );
}

export default function AdminApp() {
  return (
    <AdminI18nProvider>
      <AdminShell />
    </AdminI18nProvider>
  );
}
