import { Calculator, ChevronLeft, ChevronRight, Clock, MessageCircle, Sparkles, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';

export function buildProductOrderMessage(
  lang,
  productTitle,
  categoryTitle
) {
  if (lang === 'ar') {
    return `السلام عليكم، أرغب بطلب هذا المنتج والاستفسار عنه:\n• المنتج: ${productTitle}\n• القسم: ${categoryTitle}`;
  }
  return `Hello, I would like to order / inquire about:\n• Product: ${productTitle}\n• Category: ${categoryTitle}`;
}

const SWIPE_DISTANCE = 40;

// Product viewer: every image of ONE product (big image, arrows, swipe,
// keyboard, thumbnails) plus that product's own details.
export function ProductModal({
  product,
  onClose,
  onRequestQuote,
  initialImageIndex = 0,
}) {
  const { lang, t, isRtl } = useLanguage();
  const [active, setActive] = useState(initialImageIndex);
  const touchStartX = useRef(null);
  const thumbRefs = useRef([]);

  const images = useMemo(() => {
    if (!product) return [];
    return product.images?.length ? product.images : [product.image].filter(Boolean);
  }, [product]);
  const total = images.length;

  useEffect(() => {
    setActive(initialImageIndex);
  }, [product?.id, initialImageIndex]);

  useEffect(() => {
    if (!product) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const step = (delta) => setActive((i) => (total ? (i + delta + total) % total : 0));
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') step(isRtl ? -1 : 1);
      else if (e.key === 'ArrowLeft') step(isRtl ? 1 : -1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose, total, isRtl]);

  useEffect(() => {
    thumbRefs.current[active]?.scrollIntoView({
      block: 'nearest',
      inline: 'center',
      behavior: 'smooth',
    });
  }, [active]);

  if (!product) return null;

  const go = (delta) => setActive((i) => (i + delta + total) % total);

  const onTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchStartX.current === null || total < 2) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < SWIPE_DISTANCE) return;
    // Swiping toward the start side shows the next image in either direction.
    const forward = isRtl ? dx > 0 : dx < 0;
    go(forward ? 1 : -1);
  };

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const productTitle = t(product.title);
  const categoryTitle = category ? t(category.title) : '';
  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, productTitle, categoryTitle)
  );

  const caption = product.imageCaptions?.[active];
  const captionText = caption ? caption[lang] || caption.en || caption.ar : '';
  const rtlLeading = isRtl ? 'leading-[2.1]' : '';

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={productTitle}
      className="fixed inset-0 z-[60] flex items-end justify-center bg-[#1A1816]/85 backdrop-blur-sm sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        className="animate-fade-grid relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-3xl border-2 border-[#C5A059] bg-[#FAF8F5] shadow-2xl sm:rounded-2xl lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t(UI.galleryPage.close)}
          className="absolute end-3 top-3 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C5A059]/70 bg-[#1A1816]/85 text-[#FAF8F5] transition-colors hover:bg-[#1A1816]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex shrink-0 flex-col bg-[#1A1816] lg:w-[56%]">
          <div
            className="relative touch-pan-y select-none"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <ImageWithFallback
              key={images[active] || active}
              imageKey={product.imageKey}
              src={images[active] || product.image}
              alt={`${productTitle} ${active + 1}`}
              aspectClass="aspect-[4/3] lg:aspect-[4/3.4]"
            />
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A1816]/70 to-transparent"
              aria-hidden="true"
            />

            {categoryTitle && (
              <span
                className={`pointer-events-none absolute start-3 top-3 max-w-[60%] truncate rounded-full border border-[#C5A059] bg-[#0F5C4E]/95 px-3.5 py-1 text-xs font-extrabold text-[#FAF8F5] shadow-md ${rtlLeading}`}
              >
                {categoryTitle}
              </span>
            )}

            {total > 1 && (
              <>
                <span className="pointer-events-none absolute bottom-3 start-3 rounded-full border border-[#FAF8F5]/20 bg-[#1A1816]/80 px-3 py-1 text-xs font-bold tabular-nums text-[#E8D5AE]">
                  {active + 1} / {total}
                </span>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label={t(UI.discovery.previousLabel)}
                  className="absolute start-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C5A059]/70 bg-[#1A1816]/85 text-[#FAF8F5] shadow-lg transition-colors hover:bg-[#0F5C4E]"
                >
                  {isRtl ? <ChevronRight className="h-6 w-6" /> : <ChevronLeft className="h-6 w-6" />}
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label={t(UI.discovery.nextLabel)}
                  className="absolute end-3 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#C5A059]/70 bg-[#1A1816]/85 text-[#FAF8F5] shadow-lg transition-colors hover:bg-[#0F5C4E]"
                >
                  {isRtl ? <ChevronLeft className="h-6 w-6" /> : <ChevronRight className="h-6 w-6" />}
                </button>
              </>
            )}
          </div>

          {total > 1 && (
            <div
              className="no-scrollbar flex gap-2 overflow-x-auto px-3 py-3"
              aria-label={isRtl ? 'صور المنتج' : 'Product images'}
            >
              {images.map((url, index) => (
                <button
                  key={`${url}-${index}`}
                  ref={(el) => {
                    thumbRefs.current[index] = el;
                  }}
                  type="button"
                  onClick={() => setActive(index)}
                  aria-label={`${index + 1} / ${total}`}
                  aria-pressed={active === index}
                  className={`h-14 w-14 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] sm:h-16 sm:w-16 ${
                    active === index
                      ? 'border-[#C5A059] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img
                    src={url}
                    alt=""
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain p-5 sm:p-7">
          {captionText && (
            <p className={`text-sm font-semibold text-[#6B645C] ${rtlLeading}`}>{captionText}</p>
          )}

          <div className="space-y-2">
            <h2
              className={`text-xl font-extrabold text-[#1A1816] sm:text-2xl lg:pe-10 ${
                isRtl ? 'leading-[2.1]' : 'font-luxury-serif leading-snug'
              }`}
            >
              {productTitle}
            </h2>
            {product.title?.ur && (
              <p
                lang="ur"
                dir="rtl"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                className="text-base font-bold leading-[2.3] text-[#0F5C4E] sm:text-lg"
              >
                {product.title.ur}
              </p>
            )}
            {t(product.description) && (
              <p
                className={`whitespace-pre-line text-sm text-[#3F3F46] sm:text-base ${
                  isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {t(product.description)}
              </p>
            )}
            {product.description?.ur && (
              <p
                lang="ur"
                dir="rtl"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                className="whitespace-pre-line text-sm leading-[2.3] text-[#3F3F46] sm:text-base"
              >
                {product.description.ur}
              </p>
            )}
          </div>

          {(t(product.fabric) || t(product.priceText) || t(product.leadTime)) && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {t(product.fabric) && (
                <div className="space-y-1 rounded-xl border border-[#1A1816]/10 bg-white p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F5C4E]">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#C5A059]" />
                    <span className={rtlLeading}>{t(UI.productsPage.fabricLabel)}</span>
                  </div>
                  <p className={`text-sm font-bold text-[#1A1816] ${rtlLeading}`}>{t(product.fabric)}</p>
                </div>
              )}

              {(t(product.priceText) || t(product.leadTime)) && (
                <div className="space-y-1 rounded-xl border border-[#C5A059]/45 bg-[#F3EFE8] p-4">
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#8A631D]">
                    <span className={rtlLeading}>{t(UI.discovery.modalPriceLabel)}</span>
                    {t(product.leadTime) && (
                      <span className="inline-flex items-center gap-1 font-cairo text-[#0F5C4E]">
                        <Clock className="h-3.5 w-3.5 shrink-0" />
                        <span>{t(product.leadTime)}</span>
                      </span>
                    )}
                  </div>
                  {t(product.priceText) && (
                    <p className={`text-sm font-extrabold tabular-nums text-[#1A1816] ${rtlLeading}`}>
                      {t(product.priceText)}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col items-stretch gap-3 pt-1 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl border-2 border-[#C5A059] bg-[#0F5C4E] px-5 py-3 text-sm font-extrabold text-[#FAF8F5] shadow-md transition-colors hover:bg-[#0B463B] sm:text-base"
            >
              <MessageCircle className="h-5 w-5 shrink-0 text-[#E8D5AE]" />
              <span className={isRtl ? 'leading-[1.9]' : ''}>{t(UI.discovery.orderWhatsappBtn)}</span>
            </a>

            {onRequestQuote && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product.categoryId, productTitle);
                }}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#C5A059]/45 bg-[#1A1816] px-5 py-3 text-sm font-bold text-[#E8D5AE] transition-colors hover:bg-[#27272A]"
              >
                <Calculator className="h-4 w-4 shrink-0 text-[#C5A059]" />
                <span className={isRtl ? 'leading-[1.9]' : ''}>{t(UI.productsPage.requestQuote)}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
