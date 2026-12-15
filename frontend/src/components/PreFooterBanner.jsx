import { MessageCircle, Phone, Ruler, SwatchBook } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';
import { ScrollReveal } from './ScrollReveal';

export function PreFooterBanner() {
  const { lang, t, isRtl } = useLanguage();

  return (
    <section className="relative py-14 sm:py-16 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] border-t border-[#C5A059]/20">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1A1816] via-[#26231D] to-[#1A1816] border-2 border-[#C5A059] px-6 py-10 sm:px-12 sm:py-14 text-[#FAF8F5] shadow-xl">
          <div
            className="pointer-events-none absolute -top-24 -end-24 w-72 h-72 rounded-full bg-[#C5A059]/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -start-24 w-72 h-72 rounded-full bg-[#0F5C4E]/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#C5A059]/20 border border-[#C5A059] text-[#EAD8B3] text-xs sm:text-sm font-bold">
                <Ruler className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(UI.preFooter.pill)}
                </span>
              </div>

              <h2
                className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#FFFFFF] ${
                  isRtl ? 'leading-[2.1]' : 'leading-tight'
                }`}
              >
                <span className="text-[#EAD8B3]">{t(UI.preFooter.title)}</span>
              </h2>

              <p
                className={`text-sm sm:text-base text-[#FAF8F5]/85 max-w-2xl ${
                  isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {t(UI.preFooter.subtitle)}
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs sm:text-sm text-[#EAD8B3]">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <SwatchBook className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>{t(BUSINESS.contactPerson)}</span>
                </span>
                <span className="text-[#FAF8F5]/30" aria-hidden="true">
                  •
                </span>
                <span dir="ltr" className="font-cairo font-bold tabular-nums">
                  {BUSINESS.phone.displayIntl} / {BUSINESS.phone.displayLocal}
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-stretch">
              <a
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#B28E47] text-[#1A1816] font-extrabold text-sm sm:text-base transition-transform hover:-translate-y-0.5 shadow-lg text-center"
              >
                <MessageCircle className="w-5 h-5 shrink-0" />
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.preFooter.whatsappBtn)}
                </span>
              </a>

              <a
                href={BUSINESS.phone.telHref}
                className="min-h-[48px] inline-flex flex-wrap items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-xl bg-[#FFFFFF]/10 hover:bg-[#FFFFFF]/20 text-[#FFFFFF] border-2 border-[#EAD8B3]/60 font-extrabold text-sm sm:text-base transition-transform hover:-translate-y-0.5 text-center"
              >
                <Phone className="w-5 h-5 text-[#C5A059] shrink-0" />
                <span className="font-cairo">{t(BUSINESS.phone.callLabel)}</span>
                <span dir="ltr" className="font-cairo tabular-nums text-[#EAD8B3]">
                  {BUSINESS.phone.displayLocal}
                </span>
              </a>
            </div>
          </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
