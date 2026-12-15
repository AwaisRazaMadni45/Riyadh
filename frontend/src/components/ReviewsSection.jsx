import { MapPin, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { UI } from '../data/translations';
import { ScrollReveal } from './ScrollReveal';
import { SectionHeader } from './SectionHeader';

export function ReviewsSection() {
  const { t, isRtl } = useLanguage();
  const { reviews: REVIEWS } = useSiteData();
  const avgRating = REVIEWS.length
    ? Math.round((REVIEWS.reduce((sum, item) => sum + item.rating, 0) / REVIEWS.length) * 10) / 10
    : 0;

  if (REVIEWS.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto space-y-10">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center gap-5">
            <SectionHeader
              pill={t(UI.homeSections.reviewsPill)}
              headingPrefix={t(UI.homeSections.reviewsHeadingA)}
              headingHighlight={t(UI.homeSections.reviewsHeadingEmerald)}
              highlightTone="emerald"
              align="center"
            />

            <div className="inline-flex flex-wrap items-center justify-center gap-3 px-5 py-3 rounded-2xl bg-white border-2 border-[#C5A059]/50 shadow-xs">
              <div className="flex items-center gap-1 text-[#C5A059]" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.round(avgRating)
                        ? 'fill-[#C5A059] text-[#C5A059]'
                        : 'text-[#C5A059]/35'
                    }`}
                  />
                ))}
              </div>
              <span
                dir="ltr"
                className="font-cairo font-extrabold text-lg sm:text-xl text-[#1A1816] tabular-nums"
              >
                {avgRating.toFixed(1)} / 5
              </span>
              <span className="text-[#1A1816]/25" aria-hidden="true">
                •
              </span>
              <span
                className={`text-xs sm:text-sm font-bold text-[#0F5C4E] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(UI.extras.reviewsAverageLabel)} ({REVIEWS.length}{' '}
                {t(UI.extras.reviewsCountSuffix)})
              </span>
            </div>

            <p
              className={`md:hidden text-xs font-semibold text-[#52525B] ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {t(UI.extras.swipeHint)}
            </p>
          </div>
        </ScrollReveal>

        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-3 md:pb-0 no-scrollbar">
          {REVIEWS.map((review, idx) => (
            <ScrollReveal
              key={review.id}
              delayMs={idx * 60}
              className="w-[84vw] max-w-[320px] sm:max-w-[360px] md:w-auto md:max-w-none shrink-0 md:shrink snap-center flex"
            >
              <article className="flex flex-col justify-between w-full p-6 rounded-2xl bg-white border border-[#1A1816]/10 hover:border-[#C5A059]/70 shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-0.5 text-[#C5A059]"
                    aria-label={`${review.rating} / 5`}
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating
                            ? 'fill-[#C5A059] text-[#C5A059]'
                            : 'text-[#1A1816]/15'
                        }`}
                      />
                    ))}
                  </div>
                  {t(review.service) && (
                    <span
                      className={`text-xs font-bold text-[#0F5C4E] ${
                        isRtl ? 'leading-[2.1]' : ''
                      }`}
                    >
                      {t(review.service)}
                    </span>
                  )}
                </div>

                <p
                  className={`text-sm sm:text-base text-[#1A1816]/90 flex-1 ${
                    isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                  }`}
                >
                  “{t(review.comment)}”
                </p>

                <div className="pt-3 border-t border-[#1A1816]/10 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span
                    className={`font-extrabold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(review.clientName)}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[#52525B] font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                    <span className={isRtl ? 'leading-[2.1]' : ''}>
                      {t(review.district)}
                    </span>
                  </span>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
