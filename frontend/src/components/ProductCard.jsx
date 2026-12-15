import { Eye, MessageCircle, Scissors } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { buildProductOrderMessage } from './ProductModal';

export function ProductCard({ product, onView }) {
  const { lang, t, isRtl } = useLanguage();

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const productTitle = t(product.title);
  const categoryTitle = category ? t(category.title) : '';

  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, productTitle, categoryTitle)
  );

  return (
    <article className="group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#C5A059]/28 overflow-hidden shadow-xs hover:shadow-xl hover:border-[#C5A059] transition-all duration-200 hover:-translate-y-1">
      <div className="relative w-full overflow-hidden bg-[#FAF8F5]">
        <button
          type="button"
          onClick={() => onView(product)}
          className="block w-full text-start overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
        >
          <ImageWithFallback
            imageKey={product.imageKey}
            src={product.image}
            alt={productTitle}
            aspectClass="aspect-[4/3]"
            className="transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1A1816]/65 via-[#1A1816]/15 to-transparent pointer-events-none"
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          onClick={() => onView(product)}
          aria-label={`${t(UI.discovery.viewBtn)} ${productTitle}`}
          className="absolute top-3 end-3 w-10 h-10 rounded-full bg-[#FFFFFF]/92 hover:bg-[#1A1816] text-[#1A1816] hover:text-[#EAD8B3] border border-[#C5A059]/40 shadow-sm backdrop-blur-xs inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <Eye className="w-4 h-4" />
        </button>

        {t(product.leadTime) && (
          <span className="absolute bottom-2.5 start-3.5 text-[11px] sm:text-xs font-bold text-[#EAD8B3] font-cairo pointer-events-none">
            {t(product.leadTime)}
          </span>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 sm:p-6 gap-3.5">
        {categoryTitle && (
          <p
            className={`text-[11px] sm:text-xs font-bold text-[#9A7835] ${
              isRtl ? 'leading-[1.9]' : 'tracking-[0.08em] uppercase'
            }`}
          >
            {categoryTitle}
          </p>
        )}

        <div className="space-y-1.5">
          <h3
            onClick={() => onView(product)}
            className={`text-base sm:text-lg font-extrabold text-[#1A1816] group-hover:text-[#9A7835] transition-colors cursor-pointer ${
              isRtl ? 'leading-[1.95]' : 'font-luxury-serif leading-snug'
            }`}
          >
            {productTitle}
          </h3>
          {product.title?.ur && (
            <p
              lang="ur"
              dir="rtl"
              style={{ fontFamily: "'Noto Nastaliq Urdu', serif" }}
              className="text-sm sm:text-base text-[#0F5C4E] font-bold leading-[2.2]"
            >
              {product.title.ur}
            </p>
          )}
          <p
            className={`text-xs sm:text-sm text-[#57524C] line-clamp-2 ${
              isRtl ? 'leading-[2.1]' : 'leading-relaxed'
            }`}
          >
            {t(product.description)}
          </p>
        </div>

        <div className="mt-auto pt-3.5 border-t border-[#1A1816]/8 space-y-2.5">
{t(product.fabric) && (
          <div className="flex items-start gap-2 px-3 py-2 rounded-lg bg-[#FAF8F5] border border-[#1A1816]/6 text-xs text-[#3D3935]">
            <Scissors className="w-3.5 h-3.5 text-[#C5A059] mt-1 shrink-0" />
            <p className={isRtl ? 'leading-[1.95]' : 'leading-snug'}>
              <span className="font-bold text-[#1A1816] me-1">
                {t(UI.productsPage.fabricLabel)}
              </span>
              <span>{t(product.fabric)}</span>
            </p>
          </div>
)}

          {t(product.priceText) && (
          <div className="inline-flex w-full items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-[#FAF8F5] border border-[#C5A059]/55">
            <span
              className={`text-xs sm:text-sm font-extrabold text-[#8A6728] font-cairo tabular-nums ${
                isRtl ? 'leading-[1.9]' : ''
              }`}
            >
              {t(product.priceText)}
            </span>
          </div>
          )}
        </div>

        <div className="flex items-center gap-2 pt-1.5">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F5143] hover:bg-[#0B3F34] text-[#FFFFFF] border border-[#C5A059]/45 text-xs sm:text-[13px] font-bold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#EAD8B3] shrink-0" />
            <span className={`truncate ${isRtl ? 'leading-[1.9]' : ''}`}>
              {t(UI.discovery.orderWhatsappBtn)}
            </span>
          </a>

          <button
            type="button"
            onClick={() => onView(product)}
            className="min-h-[44px] inline-flex items-center justify-center px-3.5 py-2.5 rounded-xl bg-[#FAF8F5] hover:bg-[#C5A059]/15 text-[#1A1816] border border-[#C5A059]/45 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className={isRtl ? 'leading-[1.9]' : ''}>
              {t(UI.discovery.viewBtn)}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
