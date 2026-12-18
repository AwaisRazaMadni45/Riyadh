import {
  ArrowLeft,
  ArrowRight,
  Check,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { useState } from 'react';
import { CountersStrip } from '../components/CountersStrip';
import { EmptyPanel, ErrorPanel, GridSkeleton } from '../components/DataStates';
import {
  DiscoveryFilterTabs,
  TAB_CATEGORY_MAP,
} from '../components/DiscoveryFilterTabs';
import { ExtraServicesStrip } from '../components/ExtraServicesStrip';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ProductCard } from '../components/ProductCard';
import { ProductModal } from '../components/ProductModal';
import { ReviewsSection } from '../components/ReviewsSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { getImage } from '../data/images';
import { UI } from '../data/translations';

export function HomePage({ onNavigate }) {
  const { lang, t, isRtl } = useLanguage();
  const { products: PRODUCTS, status, failed, reload } = useSiteData();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const filteredProducts =
    activeTab === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => TAB_CATEGORY_MAP[activeTab].includes(p.categoryId));

  // Home shows a short preview: 6 on laptops (2 rows of 3), 4 on phones and
  // tablets. The full list lives on the Products page.
  const homeProducts = filteredProducts.slice(0, 6);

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
  };

  return (
    <div className="bg-[#FAF8F5]">
      <section className="relative min-h-[500px] md:min-h-[600px] lg:min-h-[650px] flex items-center overflow-hidden border-b-2 border-[#C5A059] bg-[#171513]">
        <img
          src={getImage('heroMain')}
          alt={t(BUSINESS.brandName)}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
        />

        <div
          className={`absolute inset-0 ${
            isRtl
              ? 'bg-gradient-to-l from-[#1A1816]/90 via-[#1A1816]/62 to-[#1A1816]/28'
              : 'bg-gradient-to-r from-[#1A1816]/90 via-[#1A1816]/62 to-[#1A1816]/28'
          }`}
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/85 via-[#C5A059]/10 to-[#1A1816]/25"
          aria-hidden="true"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="max-w-2xl space-y-6">
            <div
              className={`inline-flex items-center gap-3 text-xs sm:text-sm font-bold text-[#EAD8B3] ${
                isRtl ? 'leading-[2.1]' : 'tracking-[0.16em] uppercase'
              }`}
            >
              <span className="h-[1.5px] w-8 bg-[#C5A059] shrink-0" aria-hidden="true" />
              <span>{t(UI.hero.pill)}</span>
            </div>

            <h1
              className={`text-3xl sm:text-5xl lg:text-[3.65rem] font-extrabold text-[#FFFFFF] drop-shadow-xs ${
                isRtl
                  ? 'leading-[1.8]'
                  : 'font-luxury-serif leading-[1.1] tracking-tight'
              }`}
            >
              <span>{t(UI.hero.headingStart)} </span>
              <span
                className={`text-[#EAD8B3] ${
                  !isRtl ? 'italic font-semibold' : ''
                }`}
              >
                {t(UI.hero.headingGold)}
              </span>{' '}
              <span>{t(UI.hero.headingMiddle)}{'\u00A0'}</span>
              <span
                className={`text-[#C5A059] ${
                  !isRtl ? 'italic font-semibold' : ''
                }`}
              >
                {t(UI.hero.headingEmerald)}
              </span>{' '}
              <span
                className={`block mt-1.5 text-[#FFFFFF]/95 font-bold ${
                  isRtl
                    ? 'text-2xl sm:text-3xl lg:text-4xl'
                    : 'text-2xl sm:text-4xl lg:text-[2.6rem]'
                }`}
              >
                {t(UI.hero.headingEnd)}
              </span>
            </h1>

            <p
              className={`text-sm sm:text-base lg:text-[17px] text-[#FAF8F5]/88 max-w-xl ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {t(UI.hero.subtitle)}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3.5 pt-2">
              <a
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#EAD8B3] text-[#1A1816] font-extrabold text-sm sm:text-base shadow-xl transition-all duration-200 hover:-translate-y-0.5 text-center"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.hero.primaryCta)}
                </span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="min-h-[52px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-[#FFFFFF] hover:bg-[#FAF8F5] text-[#1A1816] border border-[#EAD8B3] font-extrabold text-sm sm:text-base shadow-lg transition-all duration-200 hover:-translate-y-0.5 cursor-pointer text-center"
              >
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.hero.secondaryCta)}
                </span>
                <ArrowIcon className="w-4 h-4 text-[#9A7835] shrink-0" />
              </button>
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#EAD8B3]">
              <a
                href={BUSINESS.phone.telHref}
                className="min-h-[44px] inline-flex items-center gap-2 hover:text-[#FFFFFF] transition-colors font-bold"
              >
                <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className="font-cairo">{t(BUSINESS.phone.callLabel)}:</span>
                <span dir="ltr" className="font-cairo tabular-nums text-[#FFFFFF]">
                  {BUSINESS.phone.displayIntl}
                </span>
              </a>
              <span className="text-[#C5A059]/40" aria-hidden="true">
                ·
              </span>
              <span className="font-bold text-[#FFFFFF]/95">
                {t(BUSINESS.contactPerson)}
              </span>
            </div>
          </div>

          <div className="grid mt-8 md:mt-12 pt-6 border-t border-[#EAD8B3]/25 grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-6">
            {UI.hero.trustItems.map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <span className="w-6 h-6 rounded-full bg-[#C5A059]/20 border border-[#C5A059]/70 flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5 text-[#EAD8B3]" />
                </span>
                <span
                  className={`text-xs sm:text-sm font-bold text-[#FAF8F5]/95 ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(item)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-b border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto space-y-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <SectionHeader
                pill={t(UI.discovery.pill)}
                headingPrefix={t(UI.discovery.headingA)}
                headingHighlight={t(UI.discovery.headingHighlight)}
                highlightTone="gold"
                subtitle={t(UI.discovery.sub)}
              />

              <button
                type="button"
                onClick={() => onNavigate('products')}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#1A1816] hover:bg-[#9A7835] text-[#FFFFFF] border border-[#C5A059]/60 font-bold text-sm transition-all duration-200 hover:-translate-y-0.5 self-start md:self-auto cursor-pointer shrink-0"
              >
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.homeSections.viewAllProducts)}
                </span>
                <ArrowIcon className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={80}>
            <DiscoveryFilterTabs
              activeTab={activeTab}
              onChange={setActiveTab}
              counts={tabCounts}
              showVisualCircles
              showRecentWork={false}
            />
          </ScrollReveal>

          {status === 'loading' ? (
            <GridSkeleton count={4} />
          ) : failed.products ? (
            <ErrorPanel onRetry={reload} />
          ) : filteredProducts.length === 0 ? (
            <EmptyPanel kind="products" />
          ) : (
            <>
              <div
                key={activeTab}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              >
                {homeProducts.map((product, index) => (
                  <ScrollReveal
                    key={product.id}
                    delayMs={(index % 3) * 80}
                    className={index >= 4 ? 'hidden lg:flex' : 'flex'}
                  >
                    <div className="w-full flex flex-col">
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

              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-[#1A1816] hover:bg-[#9A7835] text-white border-2 border-[#C5A059] font-extrabold text-sm transition-colors cursor-pointer"
                >
                  <span className={isRtl ? 'leading-[1.9]' : ''}>
                    {t(UI.homeSections.viewAllProducts)}
                  </span>
                  <ArrowIcon className="w-4 h-4 shrink-0" />
                </button>
              </div>
            </>
          )}
        </div>
      </section>

      <CountersStrip />

      <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-b border-[#C5A059]/20">
        <div className="max-w-7xl mx-auto space-y-12">
          <ScrollReveal>
            <SectionHeader
              pill={t(UI.homeSections.categoriesPill)}
              headingPrefix={t(UI.homeSections.categoriesHeadingA)}
              headingHighlight={t(UI.homeSections.categoriesHeadingGold)}
              highlightTone="gold"
              subtitle={t(UI.homeSections.categoriesSub)}
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
            {CATEGORIES.map((category, index) => (
              <ScrollReveal key={category.id} delayMs={index * 60} className="flex">
                <button
                  type="button"
                  onClick={() => onNavigate('products', category.id)}
                  className="group relative flex flex-col justify-end w-full min-h-[340px] sm:min-h-[370px] rounded-2xl overflow-hidden text-start border border-[#C5A059]/35 hover:border-[#C5A059] shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059]"
                >
                  <div className="absolute inset-0">
                    <ImageWithFallback
                      imageKey={category.imageKey}
                      alt={t(category.title)}
                      aspectClass="w-full h-full"
                      className="transition-transform duration-700 ease-out group-hover:scale-108"
                    />
                  </div>

                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#1A1816]/95 via-[#1A1816]/55 to-[#1A1816]/10 group-hover:from-[#1A1816]/90 transition-colors"
                    aria-hidden="true"
                  />

                  <div
                    className="absolute top-0 inset-x-0 h-[3px] bg-gradient-to-r from-transparent via-[#C5A059] to-transparent opacity-80"
                    aria-hidden="true"
                  />

                  <span className="absolute top-4 start-5 font-cairo font-bold text-xs tracking-widest text-[#EAD8B3]/90 tabular-nums">
                    0{index + 1}
                  </span>

                  <div className="relative z-10 p-6 sm:p-7 space-y-2.5">
                    {t(category.startingPrice) && (
<p className={`text-xs font-extrabold text-[#EAD8B3] font-cairo tabular-nums ${isRtl ? 'leading-[1.9]' : ''}`}>
{t(category.startingPrice)}
</p>
)}

                    <h3
                      className={`text-xl sm:text-2xl font-extrabold text-[#FFFFFF] group-hover:text-[#EAD8B3] transition-colors ${
                        isRtl ? 'leading-[1.9]' : 'font-luxury-serif leading-tight'
                      }`}
                    >
                      {t(category.title)}
                    </h3>

                    <p
                      className={`text-xs sm:text-sm text-[#FAF8F5]/82 line-clamp-2 ${
                        isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                      }`}
                    >
                      {t(category.description)}
                    </p>

                    <div className="pt-2 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#C5A059] group-hover:text-[#EAD8B3] transition-colors">
                      <span className={isRtl ? 'leading-[1.9]' : ''}>
                        {t(UI.homeSections.exploreCategory)}
                      </span>
                      <ArrowIcon className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ExtraServicesStrip />

      <ReviewsSection />

      <ProductModal
        product={selectedProduct}
        initialImageIndex={selectedImageIndex}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={(catId, title) => onNavigate('quote', catId, title)}
      />
    </div>
  );
}
