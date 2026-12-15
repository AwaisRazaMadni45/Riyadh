import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  DiscoveryFilterTabs,
  getTabForCategory,
  TAB_CATEGORY_MAP,
} from '../components/DiscoveryFilterTabs';
import { EmptyPanel, ErrorPanel, GridSkeleton } from '../components/DataStates';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { WorkCard } from '../components/WorkCard';
import { WorkLightbox } from '../components/WorkLightbox';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';

export function ProductsPage({
  selectedCategory,
  onSelectCategory,
  onRequestQuote,
}) {
  const { lang, t, isRtl } = useLanguage();
  const { products: PRODUCTS, work: RECENT_WORK, status, failed, reload } = useSiteData();

  const [activeTab, setActiveTab] = useState(() =>
    selectedCategory === 'all' ? 'all' : getTabForCategory(selectedCategory)
  );
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    if (selectedCategory !== 'all') {
      setActiveTab(getTabForCategory(selectedCategory));
    }
  }, [selectedCategory]);

  const handleMainTabChange = (tab) => {
    setActiveTab(tab);
    setLightboxIndex(null);
    if (tab === 'all' || tab === 'recent-work') {
      onSelectCategory('all');
    } else if (
      selectedCategory !== 'all' &&
      !TAB_CATEGORY_MAP[tab].includes(selectedCategory)
    ) {
      onSelectCategory('all');
    }
  };

  const handleCategoryClick = (cat) => {
    onSelectCategory(cat);
    setLightboxIndex(null);
    if (cat === 'all') {
      if (activeTab === 'recent-work') {
        setActiveTab('all');
      }
    } else {
      setActiveTab(getTabForCategory(cat));
    }
  };

  const tabCounts = {
    all: PRODUCTS.length,
    'wave-curtains': PRODUCTS.filter((p) =>
      TAB_CATEGORY_MAP['wave-curtains'].includes(p.categoryId)
    ).length,
    'blackout-sheer': PRODUCTS.filter((p) =>
      TAB_CATEGORY_MAP['blackout-sheer'].includes(p.categoryId)
    ).length,
    'arabic-majlis': PRODUCTS.filter((p) =>
      TAB_CATEGORY_MAP['arabic-majlis'].includes(p.categoryId)
    ).length,
    'lshape-american': PRODUCTS.filter((p) =>
      TAB_CATEGORY_MAP['lshape-american'].includes(p.categoryId)
    ).length,
    upholstery: PRODUCTS.filter((p) =>
      TAB_CATEGORY_MAP.upholstery.includes(p.categoryId)
    ).length,
    'recent-work': RECENT_WORK.length,
  };

  const filteredProducts =
    activeTab === 'recent-work'
      ? []
      : selectedCategory !== 'all'
        ? PRODUCTS.filter((p) => p.categoryId === selectedCategory)
        : activeTab === 'all'
          ? PRODUCTS
          : PRODUCTS.filter((p) => TAB_CATEGORY_MAP[activeTab].includes(p.categoryId));

  const activeCategoryObj =
    activeTab !== 'recent-work' && selectedCategory !== 'all'
      ? CATEGORIES.find((c) => c.id === selectedCategory) ?? null
      : null;

  const gridKey = `${activeTab}-${selectedCategory}`;

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <SectionHeader
          asH1
          pill={t(UI.productsPage.pill)}
          headingPrefix={t(UI.productsPage.headingA)}
          headingHighlight={t(UI.productsPage.headingGold)}
          highlightTone="gold"
          subtitle={t(UI.homeSections.categoriesSub)}
        />

        <DiscoveryFilterTabs
          activeTab={activeTab}
          onChange={handleMainTabChange}
          counts={tabCounts}
        />

        <div className="space-y-2.5">
          <p
            className={`text-xs sm:text-sm font-bold text-[#9A7835] ${
              isRtl ? 'leading-[2.1]' : ''
            }`}
          >
            {t(UI.discovery.categorySubFilterLabel)}
          </p>

          <div className="w-full max-w-full overflow-x-auto no-scrollbar pb-1">
            <div
              role="group"
              aria-label="6 Category filters"
              className="inline-flex sm:flex sm:flex-wrap items-center gap-2"
            >
              <button
                type="button"
                onClick={() => handleCategoryClick('all')}
                aria-pressed={selectedCategory === 'all' && activeTab !== 'recent-work'}
                className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  isRtl ? 'leading-[2.1]' : ''
                } ${
                  selectedCategory === 'all' && activeTab !== 'recent-work'
                    ? 'bg-[#1A1816] text-[#EAD8B3] border-[#C5A059] shadow-xs'
                    : 'bg-[#FFFFFF] text-[#1A1816] border-[#C5A059]/25 hover:border-[#C5A059]'
                }`}
              >
                {t(UI.discovery.allSixCategories)} ({PRODUCTS.length})
              </button>

              {CATEGORIES.map((cat) => {
                const isActive =
                  activeTab !== 'recent-work' && selectedCategory === cat.id;
                const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => handleCategoryClick(cat.id)}
                    aria-pressed={isActive}
                    className={`min-h-[44px] px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                      isRtl ? 'leading-[2.1]' : ''
                    } ${
                      isActive
                        ? 'bg-[#C5A059] text-[#1A1816] border-[#9A7835] shadow-xs'
                        : 'bg-[#FFFFFF] text-[#1A1816] border-[#C5A059]/25 hover:border-[#C5A059]'
                    }`}
                  >
                    {t(cat.title)} ({count})
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {activeCategoryObj && (
          <div className="p-6 sm:p-8 rounded-2xl bg-[#1A1816] text-[#FAF8F5] border border-[#C5A059]/60 flex flex-col md:flex-row md:items-center justify-between gap-6 animate-fade-grid">
            <div className="space-y-2 max-w-3xl">
              <h2
                className={`text-xl sm:text-2xl font-extrabold text-[#EAD8B3] ${
                  isRtl ? 'leading-[2.1]' : 'font-luxury-serif'
                }`}
              >
                {t(activeCategoryObj.title)}
              </h2>
              <p
                className={`text-sm sm:text-base text-[#FAF8F5]/85 ${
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
              className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#EAD8B3] text-[#1A1816] font-extrabold text-sm transition-colors shrink-0 text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span className={isRtl ? 'leading-[1.9]' : ''}>
                {t(UI.discovery.orderWhatsappBtn)}
              </span>
            </a>
          </div>
        )}

        {status === 'loading' ? (
          <GridSkeleton />
        ) : (activeTab === 'recent-work' ? failed.work : failed.products) ? (
          <ErrorPanel onRetry={reload} />
        ) : (activeTab === 'recent-work' ? RECENT_WORK : filteredProducts).length === 0 ? (
          <EmptyPanel kind={activeTab === 'recent-work' ? 'work' : 'products'} />
        ) : (
        <div
          key={gridKey}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {activeTab === 'recent-work'
            ? RECENT_WORK.map((work, index) => (
                <ScrollReveal
                  key={work.id}
                  delayMs={(index % 3) * 80}
                  className="flex"
                >
                  <div className="w-full flex flex-col">
                    <WorkCard
                      item={work}
                      onOpen={() => setLightboxIndex(index)}
                    />
                  </div>
                </ScrollReveal>
              ))
            : filteredProducts.map((product, index) => (
                <ScrollReveal
                  key={product.id}
                  delayMs={(index % 3) * 80}
                  className="flex"
                >
                  <div className="w-full flex flex-col">
                    <ProductCard
                      product={product}
                      onView={(p) => setSelectedProduct(p)}
                    />
                  </div>
                </ScrollReveal>
              ))}
        </div>
        )}
      </div>

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={onRequestQuote}
      />

      <WorkLightbox
        items={RECENT_WORK}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
