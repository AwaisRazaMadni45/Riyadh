import { ChevronLeft, ChevronRight, MapPin, MessageCircle, Sparkles, X } from 'lucide-react';
import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { buildProductOrderMessage } from './ProductModal';

export function WorkLightbox({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) {
  const { lang, t, isRtl } = useLanguage();

  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        const next = isRtl
          ? (activeIndex - 1 + items.length) % items.length
          : (activeIndex + 1) % items.length;
        onChangeIndex(next);
      } else if (e.key === 'ArrowLeft') {
        const next = isRtl
          ? (activeIndex + 1) % items.length
          : (activeIndex - 1 + items.length) % items.length;
        onChangeIndex(next);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, activeIndex, items.length, isRtl, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const activeItem = items[activeIndex];
  const category = CATEGORIES.find((c) => c.id === activeItem.categoryId);
  const title = t(activeItem.title);
  const categoryTitle = category ? t(category.title) : '';

  const handlePrev = () => {
    onChangeIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    onChangeIndex((activeIndex + 1) % items.length);
  };

  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, title, categoryTitle)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[60] bg-[#1A1816]/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border-2 border-[#C5A059] shadow-2xl animate-fade-grid"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative bg-[#1A1816]">
          <ImageWithFallback
            imageKey={activeItem.imageKey}
            src={activeItem.image}
            alt={title}
            aspectClass="aspect-[16/10]"
          />

          <div className="absolute top-3 start-3 end-14 flex flex-wrap items-center gap-2 pointer-events-none">
            {categoryTitle && (
              <span
                className={`px-3.5 py-1 rounded-full bg-[#0F5C4E]/95 text-[#FAF8F5] border border-[#C5A059] text-xs font-extrabold shadow-md ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {categoryTitle}
              </span>
            )}
            <span className="px-3 py-1 rounded-full bg-[#1A1816]/80 text-[#E8D5AE] font-cairo font-bold text-xs tabular-nums border border-[#FAF8F5]/20">
              {activeIndex + 1} / {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t(UI.galleryPage.close)}
            className="absolute top-3 end-3 w-11 h-11 rounded-full bg-[#1A1816]/85 hover:bg-[#1A1816] text-[#FAF8F5] border border-[#C5A059]/70 flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label={t(UI.discovery.previousLabel)}
                className="absolute top-1/2 -translate-y-1/2 start-3 w-11 h-11 rounded-full bg-[#1A1816]/85 hover:bg-[#0F5C4E] text-[#FAF8F5] border border-[#C5A059]/70 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                {isRtl ? (
                  <ChevronRight className="w-6 h-6" />
                ) : (
                  <ChevronLeft className="w-6 h-6" />
                )}
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label={t(UI.discovery.nextLabel)}
                className="absolute top-1/2 -translate-y-1/2 end-3 w-11 h-11 rounded-full bg-[#1A1816]/85 hover:bg-[#0F5C4E] text-[#FAF8F5] border border-[#C5A059]/70 flex items-center justify-center transition-colors shadow-lg cursor-pointer"
              >
                {isRtl ? (
                  <ChevronLeft className="w-6 h-6" />
                ) : (
                  <ChevronRight className="w-6 h-6" />
                )}
              </button>
            </>
          )}
        </div>

        <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold text-[#0F5C4E]">
{t(activeItem.location) && (
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(activeItem.location)}
                </span>
              </span>
)}

              {t(activeItem.fabricNote) && (
              <span className="inline-flex items-center gap-1.5 text-[#8A631D]">
                <Sparkles className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(activeItem.fabricNote)}
                </span>
              </span>
              )}
            </div>

            <h3
              className={`text-lg sm:text-xl font-extrabold text-[#1A1816] ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {title}
            </h3>
            {t(activeItem.description) && (
              <p
                className={`text-sm text-[#3F3F46] ${
                  isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {t(activeItem.description)}
              </p>
            )}
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FAF8F5] border-2 border-[#C5A059] font-extrabold text-sm transition-colors shrink-0 shadow-md"
          >
            <MessageCircle className="w-5 h-5 text-[#E8D5AE] shrink-0" />
            <span className={isRtl ? 'leading-[1.9]' : ''}>
              {t(UI.galleryPage.requestSimilar)}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
