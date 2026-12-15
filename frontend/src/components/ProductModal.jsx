import { Calculator, Clock, MessageCircle, Sparkles, X } from 'lucide-react';
import { useEffect, useState } from 'react';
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
    return `السلام عليكم المعلم عدنان، أرغب بطلب هذا المنتج والاستفسار عنه:\n• المنتج: ${productTitle}\n• القسم: ${categoryTitle}`;
  }
  return `Hello Al-Muallim Adnan, I would like to order / inquire about:\n• Product: ${productTitle}\n• Category: ${categoryTitle}`;
}

export function ProductModal({
  product,
  onClose,
  onRequestQuote,
}) {
  const { lang, t, isRtl } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setActiveImage(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const productTitle = t(product.title);
  const categoryTitle = category ? t(category.title) : '';
  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, productTitle, categoryTitle)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={productTitle}
      className="fixed inset-0 z-[60] bg-[#1A1816]/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border-2 border-[#C5A059] shadow-2xl animate-fade-grid"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <ImageWithFallback
            imageKey={product.imageKey}
            src={product.images?.[activeImage] || product.image}
            alt={productTitle}
            aspectClass="aspect-[16/10]"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A1816]/75 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {product.images?.length > 1 && (
            <div className="absolute bottom-3 end-4 flex gap-1.5">
              {product.images.slice(0, 5).map((url, index) => (
                <button
                  key={url}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`${index + 1} / ${product.images.length}`}
                  aria-pressed={activeImage === index}
                  className={`w-11 h-11 rounded-lg overflow-hidden border-2 cursor-pointer ${
                    activeImage === index ? 'border-[#C5A059]' : 'border-white/70'
                  }`}
                >
                  <img src={url} alt="" loading="lazy" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {categoryTitle && (
            <span
              className={`absolute bottom-3 start-4 inline-flex items-center px-3.5 py-1 rounded-full bg-[#0F5C4E] text-[#FAF8F5] border border-[#C5A059] text-xs font-extrabold shadow-md ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {categoryTitle}
            </span>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI.galleryPage.close)}
            className="absolute top-3 end-3 w-11 h-11 rounded-full bg-[#1A1816]/85 hover:bg-[#1A1816] text-[#FAF8F5] border border-[#C5A059]/70 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 sm:p-7 space-y-5">
          <div className="space-y-2">
            <h2
              className={`text-xl sm:text-2xl font-extrabold text-[#1A1816] ${
                isRtl ? 'leading-[2.1]' : 'leading-snug'
              }`}
            >
              {productTitle}
            </h2>
            {product.title?.ur && (
              <p
                lang="ur"
                dir="rtl"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                className="text-base sm:text-lg text-[#0F5C4E] font-bold leading-[2.3]"
              >
                {product.title.ur}
              </p>
            )}
            <p
              className={`text-sm sm:text-base text-[#3F3F46] ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {t(product.description)}
            </p>
            {product.description?.ur && (
              <p
                lang="ur"
                dir="rtl"
                style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
                className="text-sm sm:text-base text-[#3F3F46] leading-[2.3]"
              >
                {product.description.ur}
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
{t(product.fabric) && (
            <div className="p-4 rounded-xl bg-white border border-[#1A1816]/10 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#0F5C4E]">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(UI.productsPage.fabricLabel)}
                </span>
              </div>
              <p
                className={`text-sm font-bold text-[#1A1816] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(product.fabric)}
              </p>
            </div>
)}

            {(t(product.priceText) || t(product.leadTime)) && (
            <div className="p-4 rounded-xl bg-[#F3EFE8] border border-[#C5A059]/45 space-y-1">
              <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-[#8A631D]">
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(UI.discovery.modalPriceLabel)}
                </span>
                {t(product.leadTime) && (
                  <span className="inline-flex items-center gap-1 text-[#0F5C4E] font-cairo">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{t(product.leadTime)}</span>
                  </span>
                )}
              </div>
              <p
                className={`text-sm font-extrabold text-[#1A1816] tabular-nums ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(product.priceText)}
              </p>
            </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FAF8F5] border-2 border-[#C5A059] font-extrabold text-sm sm:text-base transition-colors shadow-md"
            >
              <MessageCircle className="w-5 h-5 text-[#E8D5AE] shrink-0" />
              <span className={isRtl ? 'leading-[1.9]' : ''}>
                {t(UI.discovery.orderWhatsappBtn)}
              </span>
            </a>

            {onRequestQuote && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestQuote(product.categoryId, productTitle);
                }}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#1A1816] hover:bg-[#27272A] text-[#E8D5AE] border border-[#C5A059]/45 font-bold text-sm transition-colors cursor-pointer"
              >
                <Calculator className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.productsPage.requestQuote)}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
