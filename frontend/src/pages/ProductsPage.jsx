import { ChevronDown, MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { EmptyPanel, ErrorPanel, GridSkeleton } from '../components/DataStates';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';

// Products page: same flow as the Gallery page (one filter row, a grid of
// individual cards, click a card to open all of its images). It only uses the
// products data; Gallery photos stay in the Gallery page.
const PAGE_SIZE = 12;

export function ProductsPage({
  selectedCategory,
  onSelectCategory,
  onRequestQuote,
}) {
  const { lang, t, isRtl } = useLanguage();
  const { products: PRODUCTS, status, failed, reload } = useSiteData();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedCategory]);

  const countFor = (id) => PRODUCTS.filter((p) => p.categoryId === id).length;

  const filteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.categoryId === selectedCategory);

  const activeCategoryObj =
    selectedCategory !== 'all'
      ? CATEGORIES.find((c) => c.id === selectedCategory) ?? null
      : null;

  // Hide categories that have no products yet, but never the selected one.
  const visibleCategories = CATEGORIES.filter(
    (cat) => countFor(cat.id) > 0 || cat.id === selectedCategory
  );

  const chipBase = `min-h-[44px] shrink-0 cursor-pointer snap-start whitespace-nowrap rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
    isRtl ? 'leading-[2.1]' : ''
  }`;
  const chipActive = 'border-[#C5A059] bg-[#1A1816] text-[#EAD8B3] shadow-xs';
  const chipIdle =
    'border-[#C5A059]/30 bg-white text-[#1A1816] hover:border-[#C5A059] hover:bg-[#FAF8F5]';

  const selectCategory = (id) => {
    onSelectCategory(id);
    setSelectedProduct(null);
  };

  return (
    <div className="bg-[#FAF8F5] px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl space-y-8">
        <SectionHeader
          asH1
          pill={t(UI.productsPage.pill)}
          headingPrefix={t(UI.productsPage.headingA)}
          headingHighlight={t(UI.productsPage.headingGold)}
          highlightTone="gold"
          subtitle={t(UI.productsPage.sub)}
        />

        <div className="space-y-3">
          <div className="no-scrollbar -mx-4 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
            <div
              role="group"
              aria-label={t(UI.productsPage.allFilter)}
              className="flex w-max snap-x gap-2 sm:w-auto sm:flex-wrap"
            >
              <button
                type="button"
                onClick={() => selectCategory('all')}
                aria-pressed={selectedCategory === 'all'}
                className={`${chipBase} ${selectedCategory === 'all' ? chipActive : chipIdle}`}
              >
                {t(UI.discovery.tabs.all)} ({PRODUCTS.length})
              </button>

              {visibleCategories.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => selectCategory(cat.id)}
                    aria-pressed={isActive}
                    className={`${chipBase} ${isActive ? chipActive : chipIdle}`}
                  >
                    {t(cat.title)} ({countFor(cat.id)})
                  </button>
                );
              })}
            </div>
          </div>

          {status !== 'loading' && !failed.products && filteredProducts.length > 0 && (
            <p
              className={`text-xs font-semibold text-[#7A7268] sm:text-sm ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {Math.min(visibleCount, filteredProducts.length)} {t(UI.productsPage.ofLabel)}{' '}
              {filteredProducts.length} {t(UI.productsPage.itemsLabel)}
            </p>
          )}
        </div>

        {activeCategoryObj && (
          <div className="animate-fade-grid flex flex-col justify-between gap-5 rounded-2xl border border-[#C5A059]/60 bg-[#1A1816] p-5 text-[#FAF8F5] sm:p-7 md:flex-row md:items-center">
            <div className="max-w-3xl space-y-2">
              <h2
                className={`text-lg font-extrabold text-[#EAD8B3] sm:text-2xl ${
                  isRtl ? 'leading-[2.1]' : 'font-luxury-serif'
                }`}
              >
                {t(activeCategoryObj.title)}
              </h2>
              <p
                className={`text-sm text-[#FAF8F5]/85 sm:text-base ${
                  isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {t(activeCategoryObj.description)}
              </p>
            </div>
            <a
              href={getWhatsAppUrl(
                lang,
                `${t(activeCategoryObj.title)} - ${t(UI.preFooter.title)}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#C5A059] px-6 py-3 text-center text-sm font-extrabold text-[#1A1816] transition-colors hover:bg-[#EAD8B3]"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className={isRtl ? 'leading-[1.9]' : ''}>
                {t(UI.discovery.orderWhatsappBtn)}
              </span>
            </a>
          </div>
        )}

        {status === 'loading' ? (
          <GridSkeleton />
        ) : failed.products ? (
          <ErrorPanel onRetry={reload} />
        ) : filteredProducts.length === 0 ? (
          <EmptyPanel kind="products" />
        ) : (
          <>
          <div
            key={selectedCategory}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8"
          >
            {filteredProducts.slice(0, visibleCount).map((product, index) => (
              <ScrollReveal
                key={product.id}
                delayMs={(index % 3) * 80}
                className="flex"
              >
                <div className="flex w-full min-w-0 flex-col">
                  <ProductCard
                    product={product}
                    onView={(p, imageIndex = 0) => {
                      setSelectedProduct(p);
                      setSelectedImageIndex(imageIndex);
                    }}
                  />
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filteredProducts.length > visibleCount && (
            <div className="flex justify-center pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((n) => n + PAGE_SIZE)}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-[#C5A059] bg-[#1A1816] px-8 py-3 text-sm font-extrabold text-[#EAD8B3] transition-colors hover:bg-[#9A7835] hover:text-white"
              >
                <span className={isRtl ? 'leading-[1.9]' : ''}>{t(UI.productsPage.loadMore)}</span>
                <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          )}
          </>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        initialImageIndex={selectedImageIndex}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={onRequestQuote}
      />
    </div>
  );
}
