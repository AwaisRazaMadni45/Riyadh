import { CheckCircle2, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';
import { ScrollReveal } from './ScrollReveal';
import { SectionHeader } from './SectionHeader';

export function ExtraServicesStrip() {
  const { lang, t, isRtl } = useLanguage();

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] text-[#1A1816] border-b border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto space-y-10">
        <ScrollReveal>
          <SectionHeader
            pill={t(UI.homeSections.extraPill)}
            headingPrefix={t(UI.homeSections.extraHeadingA)}
            headingHighlight={t(UI.homeSections.extraHeadingGold)}
            highlightTone="gold"
            subtitle={t(UI.homeSections.extraSub)}
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {BUSINESS.extraServices.map((srv, idx) => {
            const localizedName = t(srv.title);
            const waText =
              lang === 'ar'
                ? `السلام عليكم المعلم عدنان، أرغب بالاستفسار عن خدمة: ${srv.arabicExact}`
                : `Hello Al-Muallim Adnan, I would like to ask about "${localizedName}" (${srv.arabicExact}).`;

            return (
              <ScrollReveal key={srv.id} delayMs={idx * 55} className="flex">
                <article className="flex flex-col justify-between w-full p-6 rounded-2xl bg-[#FAF8F5] border border-[#C5A059]/35 hover:border-[#C5A059] shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 gap-4">
                  <div className="space-y-2.5">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FFFFFF] text-[#9A7835] text-xs font-cairo font-extrabold border border-[#C5A059]/50">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#0F5C4E] shrink-0" />
                      <span>{srv.arabicExact}</span>
                    </span>

                    <h3
                      className={`text-base sm:text-lg font-extrabold text-[#1A1816] ${
                        isRtl ? 'leading-[2.1]' : 'leading-snug'
                      }`}
                    >
                      {localizedName}
                    </h3>

                    <p
                      className={`text-sm text-[#4A4A4F] ${
                        isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                      }`}
                    >
                      {t(srv.description)}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-[#1A1816]/8">
                    <a
                      href={getWhatsAppUrl(lang, waText)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FFFFFF] border border-[#C5A059]/60 font-extrabold text-xs sm:text-sm transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#EAD8B3] shrink-0" />
                      <span className={isRtl ? 'leading-[1.9]' : ''}>
                        {t(UI.extras.askOnWhatsapp)}
                      </span>
                    </a>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
