import { Clock, ExternalLink, MapPin, MessageCircle, Phone, UserCheck } from 'lucide-react';
import { useState } from 'react';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';
import { API_ENABLED } from '../lib/api';
import { RequestForm } from '../components/RequestForm';

export function ContactPage() {
  const { lang, t, isRtl } = useLanguage();
  const [quickMessage, setQuickMessage] = useState('');

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <ScrollReveal>
          <SectionHeader
            asH1
            pill={t(UI.contactPage.pill)}
            headingPrefix={t(UI.contactPage.headingA)}
            headingHighlight={t(UI.contactPage.headingEmerald)}
            highlightTone="emerald"
            subtitle={t(UI.contactPage.sub)}
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollReveal className="flex">
            <a
              href={BUSINESS.phone.telHref}
              className="group w-full p-6 sm:p-7 rounded-2xl bg-white border-2 border-[#1A1816]/10 hover:border-[#C5A059] shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#1A1816] text-[#C5A059] flex items-center justify-center border border-[#C5A059]/50">
                  <Phone className="w-6 h-6" />
                </div>
                <h2
                  className={`text-lg font-extrabold text-[#1A1816] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.contactPage.callCardTitle)}
                </h2>
                <p className="text-sm font-bold text-[#0F5C4E] font-cairo">
                  {t(BUSINESS.phone.callLabel)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1A1816]/10 space-y-1">
                <p dir="ltr" className="text-xl font-cairo font-extrabold text-[#1A1816] tabular-nums">
                  {BUSINESS.phone.displayIntl}
                </p>
                <p dir="ltr" className="text-sm font-cairo font-bold text-[#8A631D] tabular-nums">
                  {BUSINESS.phone.displayLocal}
                </p>
              </div>
            </a>
          </ScrollReveal>

          <ScrollReveal delayMs={70} className="flex">
            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full p-6 sm:p-7 rounded-2xl bg-[#0F5C4E] text-[#FAF8F5] border-2 border-[#C5A059] shadow-md hover:shadow-xl transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#1A1816]/40 text-[#E8D5AE] flex items-center justify-center border border-[#C5A059]/60">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h2
                  className={`text-lg font-extrabold text-[#FAF8F5] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.contactPage.whatsappCardTitle)}
                </h2>
                <p className="text-sm text-[#EAD8B3] font-bold">
                  {t(BUSINESS.contactPerson)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#FAF8F5]/20 flex flex-wrap items-center justify-between gap-2">
                <span dir="ltr" className="text-lg font-cairo font-extrabold tabular-nums">
                  {BUSINESS.phone.displayIntl}
                </span>
                <span className="px-3 py-1 rounded-full bg-[#C5A059] text-[#1A1816] text-xs font-extrabold whitespace-nowrap">
                  {t(UI.topStrip.whatsappShort)}
                </span>
              </div>
            </a>
          </ScrollReveal>

          <ScrollReveal delayMs={140} className="flex">
            <a
              href={BUSINESS.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full p-6 sm:p-7 rounded-2xl bg-white border-2 border-[#1A1816]/10 hover:border-[#0F5C4E] shadow-xs hover:shadow-lg transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#C5A059]/20 text-[#8A631D] flex items-center justify-center border border-[#C5A059]/50">
                  <MapPin className="w-6 h-6" />
                </div>
                <h2
                  className={`text-lg font-extrabold text-[#1A1816] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.contactPage.addressCardTitle)}
                </h2>
                <p
                  className={`text-sm font-bold text-[#1A1816] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(BUSINESS.address.localized)}
                </p>
                <p
                  className={`text-xs text-[#52525B] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(BUSINESS.address.fullLocalized)}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1A1816]/10 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F5C4E] group-hover:text-[#C5A059]">
                <ExternalLink className="w-4 h-4 shrink-0" />
                <span className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(UI.extras.openInMapsBtn)}
                </span>
              </div>
            </a>
          </ScrollReveal>
        </div>

        <ScrollReveal>
          <section className="rounded-2xl bg-white border-2 border-[#C5A059]/45 shadow-sm overflow-hidden">
            <div className="p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1A1816]/10 bg-[#F3EFE8]/60">
              <div className="space-y-1">
                <h2
                  className={`text-lg sm:text-xl font-extrabold text-[#1A1816] flex items-center gap-2 ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  <MapPin className="w-5 h-5 text-[#0F5C4E] shrink-0" />
                  <span>{t(UI.extras.mapTitle)}</span>
                </h2>
                <p
                  className={`text-xs sm:text-sm text-[#3F3F46] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.extras.mapSubtitle)}
                </p>
                <p
                  className={`text-xs sm:text-sm font-bold text-[#8A631D] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(BUSINESS.address.fullLocalized)}
                </p>
              </div>

              <a
                href={BUSINESS.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FAF8F5] border-2 border-[#C5A059] font-extrabold text-sm transition-all duration-200 hover:-translate-y-0.5 shrink-0"
              >
                <ExternalLink className="w-4 h-4 text-[#E8D5AE] shrink-0" />
                <span className={isRtl ? 'leading-[1.9]' : ''}>
                  {t(UI.extras.openInMapsBtn)}
                </span>
              </a>
            </div>

            <div className="w-full h-[300px] sm:h-[380px] bg-[#F3EFE8]">
              <iframe
                title={t(UI.extras.mapTitle)}
                src={BUSINESS.address.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </section>
        </ScrollReveal>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          <ScrollReveal className="lg:col-span-7 flex">
            {API_ENABLED ? (
              <RequestForm />
            ) : (
            <div className="w-full p-6 sm:p-8 rounded-2xl bg-white border border-[#1A1816]/10 shadow-xs space-y-5">
              <h2
                className={`text-xl font-extrabold text-[#1A1816] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(UI.contactPage.quickMsgTitle)}
              </h2>

              <textarea
                rows={4}
                value={quickMessage}
                onChange={(e) => setQuickMessage(e.target.value)}
                placeholder={t(UI.contactPage.quickMsgPlaceholder)}
                className="w-full p-4 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
              />

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={getWhatsAppUrl(lang, quickMessage || undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FAF8F5] border border-[#C5A059] font-extrabold text-sm transition-all duration-200 hover:-translate-y-0.5 text-center"
                >
                  <MessageCircle className="w-5 h-5 text-[#E8D5AE] shrink-0" />
                  <span className={isRtl ? 'leading-[1.9]' : ''}>
                    {t(UI.contactPage.sendNow)}
                  </span>
                </a>

                <a
                  href={BUSINESS.phone.telHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A1816] hover:bg-[#2C2C2E] text-[#EAD8B3] font-extrabold text-sm transition-all duration-200 hover:-translate-y-0.5 text-center"
                >
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="font-cairo">{t(BUSINESS.phone.callLabel)}</span>
                </a>
              </div>
            </div>
            )}
          </ScrollReveal>

          <ScrollReveal delayMs={90} className="lg:col-span-5 flex">
            <div className="w-full p-6 sm:p-8 rounded-2xl bg-[#1A1816] text-[#FAF8F5] border-2 border-[#C5A059]/60 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <UserCheck className="w-6 h-6 text-[#C5A059] shrink-0" />
                  <div>
                    <p className="text-xs text-[#C5A059] font-bold">
                      {t(BUSINESS.brandShort)}
                    </p>
                    <p className="text-lg font-extrabold text-[#EAD8B3] leading-[2.1]">
                      {t(BUSINESS.contactPerson)}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#FAF8F5]/15 space-y-2">
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold text-sm">
                    <Clock className="w-4 h-4 shrink-0" />
                    <span className={isRtl ? 'leading-[2.1]' : ''}>
                      {t(UI.contactPage.hoursCardTitle)}
                    </span>
                  </div>
                  <p
                    className={`text-sm text-[#FAF8F5]/85 ${
                      isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                    }`}
                  >
                    {t(BUSINESS.hours)}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#FAF8F5]/15 space-y-2 text-xs sm:text-sm text-[#E8D5AE]">
                <p className={isRtl ? 'leading-[2.1]' : ''}>
                  {t(BUSINESS.cityServiceArea)}
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
