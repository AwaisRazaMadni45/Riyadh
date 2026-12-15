import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { getImage } from '../data/images';
import { PAGE_PATHS } from '../data/routes';
import { UI } from '../data/translations';

const SITE_URL = (import.meta.env.VITE_SITE_URL || '').replace(/\/+$/, '');

function absoluteUrl(path) {
  return `${SITE_URL || window.location.origin}${path}`;
}

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export function SeoHead({ currentPage }) {
  const { lang, t } = useLanguage();

  useEffect(() => {
    const meta = UI.extras.seo[currentPage];
    const title = t(meta.title);
    const description = t(meta.description);
    const pageUrl = absoluteUrl(PAGE_PATHS[currentPage]);
    const imageUrl = absoluteUrl(getImage('heroMain'));
    const brand = t(BUSINESS.brandName);

    document.title = title;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', 'index, follow, max-image-preview:large');
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', lang === 'ar' ? 'ar_SA' : 'en_US');
    setMeta('property', 'og:site_name', brand);
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', pageUrl);
    setMeta('property', 'og:image', imageUrl);
    setMeta('property', 'og:image:alt', brand);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
    setLink('canonical', pageUrl);

    const business = {
      '@type': 'FurnitureStore',
      '@id': `${absoluteUrl('/')}#business`,
      name: brand,
      alternateName: [BUSINESS.brandName.ar, BUSINESS.brandName.en],
      description,
      url: absoluteUrl('/'),
      image: imageUrl,
      telephone: BUSINESS.phone.raw,
      priceRange: '$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: BUSINESS.address.street,
        addressLocality: BUSINESS.address.city,
        addressRegion: BUSINESS.address.district,
        postalCode: BUSINESS.address.postalCode,
        addressCountry: BUSINESS.address.countryCode,
      },
      areaServed: { '@type': 'City', name: 'Riyadh' },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Saturday', 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday'],
          opens: '09:00',
          closes: '23:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Friday',
          opens: '16:00',
          closes: '23:00',
        },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: BUSINESS.phone.raw,
        contactType: 'customer service',
        availableLanguage: ['Arabic', 'English'],
      },
      hasMap: BUSINESS.address.mapsUrl,
    };

    if (currentPage === 'home') {
      business.hasOfferCatalog = {
        '@type': 'OfferCatalog',
        name: lang === 'ar' ? 'خدماتنا' : 'Our services',
        itemListElement: CATEGORIES.map((c) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: t(c.title), description: t(c.description) },
        })),
      };
    }

    const graph = [business];
    if (currentPage !== 'home') {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: brand, item: absoluteUrl('/') },
          { '@type': 'ListItem', position: 2, name: title.split('|')[0].trim(), item: pageUrl },
        ],
      });
    }

    let script = document.getElementById('structured-data');
    if (!script) {
      script = document.createElement('script');
      script.id = 'structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph });
  }, [lang, currentPage, t]);

  return null;
}
