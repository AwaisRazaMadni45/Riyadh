import { Suspense, lazy, useEffect, useState } from 'react';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PreFooterBanner } from './components/PreFooterBanner';
import { SeoHead } from './components/SeoHead';
import { TopContactStrip } from './components/TopContactStrip';
import { LanguageProvider } from './context/LanguageContext';
import { SiteDataProvider, useSiteData } from './context/SiteDataContext';
import { hrefFor, pageFromPath } from './data/routes';
import { CATEGORIES } from './data/catalog';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { QuotePage } from './pages/QuotePage';

const AdminApp = lazy(() => import('./admin/AdminApp'));

function categoryFromUrl() {
  const id = new URLSearchParams(window.location.search).get('category');
  return CATEGORIES.some((c) => c.id === id) ? id : 'all';
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState(() => pageFromPath(window.location.pathname));
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [quoteCategory, setQuoteCategory] = useState(undefined);
  const [quoteProduct, setQuoteProduct] = useState(undefined);

  useEffect(() => {
    const onPopState = () => {
      setCurrentPage(pageFromPath(window.location.pathname));
      setSelectedCategory(categoryFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (page, category, prefillProductTitle) => {
    if (page === 'products') {
      setSelectedCategory(category ?? 'all');
    }
    if (page === 'quote') {
      setQuoteCategory(category);
      setQuoteProduct(prefillProductTitle);
    }
    const url = hrefFor(page, page === 'products' ? category : undefined);
    if (window.location.pathname + window.location.search !== url) {
      window.history.pushState({}, '', url);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1A1816] overflow-x-clip">
      <SeoHead currentPage={currentPage} />
      <TopContactStrip />
      <Navbar currentPage={currentPage} onNavigate={(page) => navigate(page)} />

      <main className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={navigate} />}
        {currentPage === 'products' && (
          <ProductsPage
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onRequestQuote={(catId, title) => navigate('quote', catId, title)}
          />
        )}
        {currentPage === 'gallery' && <GalleryPage />}
        {currentPage === 'about' && <AboutPage />}
        {currentPage === 'quote' && (
          <QuotePage initialCategory={quoteCategory} prefillProduct={quoteProduct} />
        )}
        {currentPage === 'contact' && <ContactPage />}
      </main>

      <PreFooterBanner />
      <Footer onNavigate={(page, cat) => navigate(page, cat)} />
      <FloatingActions />
    </div>
  );
}

function SiteRoot() {
  const { version } = useSiteData();
  return <AppShell key={version} />;
}

export default function App() {
  if (window.location.pathname.startsWith('/admin')) {
    return (
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#FAF8F5]" />}>
        <AdminApp />
      </Suspense>
    );
  }

  return (
    <LanguageProvider>
      <SiteDataProvider>
        <SiteRoot />
      </SiteDataProvider>
    </LanguageProvider>
  );
}
