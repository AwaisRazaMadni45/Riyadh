import { Clock, Images, MessageCircle, Scissors } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { ImageWithFallback } from './ImageWithFallback';
import { buildProductOrderMessage } from './ProductModal';

// One card per product. Clicking the photo, title or "View" opens the product
// viewer with every image of that product (same idea as the Gallery lightbox).
export function ProductCard({ product, onView }) {
  const { lang, t, isRtl } = useLanguage();
  const images = product.images?.length ? product.images : [product.image].filter(Boolean);
  const photoCount = images.length;

  const category = CATEGORIES.find((c) => c.id === product.categoryId);
  const productTitle = t(product.title);
  const categoryTitle = category ? t(category.title) : '';
  const rtlLeading = isRtl ? 'leading-[2] ' : '';

  const whatsappUrl = getWhatsAppUrl(
    lang,
    buildProductOrderMessage(lang, productTitle, categoryTitle)
  );

  const open = () => onView(product, 0);

  return (
    <article className="group flex h-full w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C5A059] hover:shadow-xl">
      <button
        type="button"
        onClick={open}
        aria-label={`${t(UI.productsPage.viewPhotos)}: ${productTitle}`}
        className="relative block w-full cursor-pointer overflow-hidden text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#C5A059]"
      >
        <ImageWithFallback
          imageKey={product.imageKey}
          src={images[0] || product.image}
          alt={productTitle}
          aspectClass="aspect-[4/3]"
          className="transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#1A1816]/70 via-[#1A1816]/20 to-transparent"
          aria-hidden="true"
        />

        {categoryTitle && (
          <span
            className={`absolute start-3 top-3 max-w-[70%] truncate rounded-full border border-[#C5A059]/80 bg-[#0F5C4E]/95 px-3 py-0.5 text-[11px] font-extrabold text-[#FAF8F5] shadow-sm sm:text-xs ${rtlLeading}`}
          >
            {categoryTitle}
          </span>
        )}

        {photoCount > 1 && (
          <span className="absolute end-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#1A1816]/85 px-2.5 py-1 text-[11px] font-bold tabular-nums text-[#EAD8B3] backdrop-blur-xs sm:text-xs">
            <Images className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
            {photoCount}
          </span>
        )}

        <span
          className={`absolute bottom-3 start-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-extrabold text-[#1A1816] shadow-sm sm:text-xs ${rtlLeading}`}
        >
          {t(UI.productsPage.viewPhotos)}
        </span>
      </button>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
        <div className="space-y-1.5">
          <h3
            onClick={open}
            className={`line-clamp-2 cursor-pointer text-base font-extrabold text-[#1A1816] transition-colors group-hover:text-[#9A7835] sm:text-lg ${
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
              className="line-clamp-1 text-sm font-bold leading-[2.2] text-[#0F5C4E]"
            >
              {product.title.ur}
            </p>
          )}
          {t(product.description) && (
            <p
              className={`line-clamp-2 text-xs text-[#57524C] sm:text-sm ${
                isRtl ? 'leading-[2]' : 'leading-relaxed'
              }`}
            >
              {t(product.description)}
            </p>
          )}
        </div>

        {(t(product.fabric) || t(product.leadTime)) && (
          <ul className="flex flex-wrap gap-2 text-[11px] font-semibold text-[#3D3935] sm:text-xs">
            {t(product.fabric) && (
              <li className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#1A1816]/10 bg-[#FAF8F5] px-2.5 py-1">
                <Scissors className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                <span className="truncate">{t(product.fabric)}</span>
              </li>
            )}
            {t(product.leadTime) && (
              <li className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-[#1A1816]/10 bg-[#FAF8F5] px-2.5 py-1">
                <Clock className="h-3.5 w-3.5 shrink-0 text-[#C5A059]" aria-hidden="true" />
                <span className="truncate">{t(product.leadTime)}</span>
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto space-y-3 pt-1">
          {t(product.priceText) && (
            <p
              className={`inline-flex max-w-full rounded-full border border-[#C5A059]/55 bg-[#FAF8F5] px-3.5 py-1.5 text-xs font-extrabold tabular-nums text-[#8A6728] sm:text-sm ${
                isRtl ? 'leading-[1.9]' : ''
              }`}
            >
              <span className="truncate">{t(product.priceText)}</span>
            </p>
          )}

          <div className="flex items-stretch gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] min-w-0 flex-1 items-center justify-center gap-2 rounded-xl border border-[#C5A059]/45 bg-[#0F5143] px-3 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#0B3F34] sm:text-[13px]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#EAD8B3]" aria-hidden="true" />
              <span className={`truncate ${isRtl ? 'leading-[1.9]' : ''}`}>
                {t(UI.discovery.orderWhatsappBtn)}
              </span>
            </a>

            <button
              type="button"
              onClick={open}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#C5A059]/45 bg-[#FAF8F5] px-4 py-2.5 text-xs font-bold text-[#1A1816] transition-colors hover:bg-[#1A1816] hover:text-[#EAD8B3]"
            >
              <span className={isRtl ? 'leading-[1.9]' : ''}>{t(UI.discovery.viewBtn)}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
