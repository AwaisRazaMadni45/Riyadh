import { Eye, MapPin, MessageCircle, Sparkles } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { buildProductOrderMessage } from './ProductModal';

export function WorkCard({ item, onOpen }) {
  const { lang, t, isRtl } = useLanguage();
  const category = CATEGORIES.find((c) => c.id === item.categoryId);
  const title = t(item.title);
  const categoryTitle = category ? t(category.title) : '';

  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, title, categoryTitle)
  );

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#1A1816]/10 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C5A059]/70 transition-all duration-200 hover:-translate-y-1">
      <button
        type="button"
        onClick={onOpen}
        className="relative w-full text-start overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
      >
        <ImageWithFallback
          imageKey={item.imageKey}
          src={item.image}
          alt={title}
          aspectClass="aspect-[4/3]"
          className="transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A1816]/80 via-[#1A1816]/25 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {categoryTitle && (
          <span
            className={`absolute top-3 start-3 inline-flex items-center px-3 py-0.5 rounded-full bg-[#0F5C4E]/95 text-[#FAF8F5] border border-[#C5A059]/80 text-[11px] sm:text-xs font-extrabold shadow-sm max-w-[calc(100%-1.5rem)] truncate ${
              isRtl ? 'leading-[2.1]' : ''
            }`}
          >
            {categoryTitle}
          </span>
        )}

{t(item.location) && (
        <span className="absolute bottom-2.5 start-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#E8D5AE]">
          <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
          <span className={isRtl ? 'leading-[2.1]' : ''}>{t(item.location)}</span>
        </span>
)}

      </button>

      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3">
        <div className="space-y-1.5">
          <h3
            onClick={onOpen}
            className={`text-base sm:text-lg font-extrabold text-[#1A1816] group-hover:text-[#0F5C4E] transition-colors cursor-pointer ${
              isRtl ? 'leading-[2.1]' : 'leading-snug'
            }`}
          >
            {title}
          </h3>
          {t(item.description) && (
            <p
              className={`text-sm text-[#3F3F46] ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {t(item.description)}
            </p>
          )}
        </div>

{t(item.fabricNote) && (
        <div className="mt-auto pt-3 border-t border-[#1A1816]/10">
          <div className="flex items-start gap-2 text-xs sm:text-sm text-[#1A1816]/85">
            <Sparkles className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
            <p className={isRtl ? 'leading-[2.1]' : 'leading-snug'}>
              <span className="font-bold text-[#0F5C4E] me-1">
                {t(UI.productsPage.fabricLabel)}
              </span>
              <span>{t(item.fabricNote)}</span>
            </p>
          </div>
        </div>
)}

        <div className="grid grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={onOpen}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#1A1816] text-[#1A1816] hover:text-[#E8D5AE] border border-[#1A1816]/20 text-xs font-extrabold transition-colors cursor-pointer"
          >
            <Eye className="w-4 h-4 shrink-0" />
            <span className={`truncate ${isRtl ? 'leading-[1.9]' : ''}`}>
              {t(UI.discovery.previewWorkBtn)}
            </span>
          </button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FAF8F5] border border-[#C5A059]/50 text-xs font-extrabold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#E8D5AE] shrink-0" />
            <span className={`truncate ${isRtl ? 'leading-[1.9]' : ''}`}>
              {t(UI.discovery.orderWhatsappBtn)}
            </span>
          </a>
        </div>
      </div>
    </article>
  );
}
