import { MapPin, Phone, UserCheck } from 'lucide-react';
import { ExtraServicesStrip } from '../components/ExtraServicesStrip';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { ReviewsSection } from '../components/ReviewsSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';
import { UI } from '../data/translations';

export function AboutPage() {
  const { t, isRtl } = useLanguage();

  return (
    <div className="bg-[#FAF8F5]">
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <ScrollReveal className="lg:col-span-6 flex flex-col justify-center gap-5">
            <SectionHeader
              asH1
              pill={t(UI.aboutPage.pill)}
              headingPrefix={t(UI.aboutPage.headingA)}
              headingHighlight={t(UI.aboutPage.headingGold)}
              highlightTone="gold"
            />

            <p
              className={`text-sm sm:text-base text-[#3F3F46] ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {t(UI.aboutPage.storyP1)}
            </p>
            <p
              className={`text-sm sm:text-base text-[#3F3F46] ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {t(UI.aboutPage.storyP2)}
            </p>

            <div className="p-5 rounded-2xl bg-[#FFFFFF] text-[#1A1816] border-2 border-[#C5A059]/60 shadow-xs space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 font-extrabold text-[#1A1816]">
                  <UserCheck className="w-5 h-5 text-[#C5A059] shrink-0" />
                  <span className={isRtl ? 'leading-[2.1]' : ''}>
                    {t(BUSINESS.contactPerson)}
                  </span>
                </span>
                <a
                  href={BUSINESS.phone.telHref}
                  className="min-h-[44px] inline-flex items-center gap-2 text-xs sm:text-sm font-cairo font-bold text-[#9A7835] hover:text-[#1A1816]"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span dir="ltr" className="tabular-nums">
                    {BUSINESS.phone.displayIntl}
                  </span>
                </a>
              </div>

              <a
                href={BUSINESS.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] flex items-start gap-2 text-xs sm:text-sm text-[#4A4A4F] hover:text-[#9A7835] transition-colors"
              >
                <MapPin className="w-4 h-4 text-[#C5A059] mt-1.5 shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(BUSINESS.address.fullLocalized)}
                </span>
              </a>
            </div>
          </ScrollReveal>

          <ScrollReveal delayMs={100} className="lg:col-span-6 flex">
            <div className="w-full rounded-2xl overflow-hidden border-2 border-[#C5A059]/60 shadow-xl">
              <ImageWithFallback
                imageKey="aboutWorkshop"
                alt={t(BUSINESS.brandName)}
                aspectClass="h-full w-full aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FAF8F5] border-y border-[#C5A059]/25">
        <div className="max-w-7xl mx-auto space-y-10">
          <ScrollReveal>
            <SectionHeader
              pill={t(BUSINESS.contactPerson)}
              headingPrefix={t(UI.aboutPage.processHeading)}
              headingHighlight=""
              highlightTone="gold"
            />
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {UI.aboutPage.steps.map((step, idx) => (
              <ScrollReveal key={step.num} delayMs={idx * 70} className="flex">
                <div className="w-full p-6 rounded-2xl bg-white border border-[#1A1816]/10 hover:border-[#C5A059]/60 shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 space-y-3">
                  <span className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#0F5C4E] text-[#E8D5AE] font-cairo font-extrabold text-base border border-[#C5A059]/60 tabular-nums">
                    {step.num}
                  </span>
                  <h3
                    className={`text-base sm:text-lg font-extrabold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(step.title)}
                  </h3>
                  <p
                    className={`text-sm text-[#3F3F46] ${
                      isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                    }`}
                  >
                    {t(step.desc)}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <ExtraServicesStrip />

      <ReviewsSection />
    </div>
  );
}
