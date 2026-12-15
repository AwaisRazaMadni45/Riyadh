export const PAGE_PATHS = {
  home: '/',
  products: '/products',
  gallery: '/gallery',
  about: '/about',
  quote: '/quote',
  contact: '/contact',
};

export function pageFromPath(pathname) {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const entry = Object.entries(PAGE_PATHS).find(([, path]) => path === clean);
  return entry ? entry[0] : 'home';
}

export function hrefFor(page, category) {
  const base = PAGE_PATHS[page] || '/';
  return page === 'products' && category ? `${base}?category=${category}` : base;
}
