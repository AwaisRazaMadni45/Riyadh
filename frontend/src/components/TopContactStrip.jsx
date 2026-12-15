import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';

export function TopContactStrip() {
  const { lang, t, isRtl } = useLanguage();

  const shortLocation = isRtl ? 'حي المرسلات، الرياض' : 'Al-Mursalat, Riyadh';

  return (
    <div className="bg-[#171513] text-[#FAF8F5] border-b border-[#2A2622]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:hidden py-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
          <a
            href={BUSINESS.phone.telHref}
            className="inline-flex items-center gap-1.5 text-[#EAD8B3] hover:text-[#FFFFFF] font-bold whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span dir="ltr" className="font-cairo tabular-nums text-[#FFFFFF]">
              {BUSINESS.phone.displayIntl}
            </span>
          </a>

          <span className="text-[#C5A059]/50" aria-hidden="true">
            •
          </span>

          <a
            href={BUSINESS.address.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1 text-[#FAF8F5]/90 hover:text-[#EAD8B3] font-medium whitespace-nowrap ${
              isRtl ? 'leading-[1.9]' : ''
            }`}
          >
            <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
            <span>{shortLocation}</span>
          </a>
        </div>

        <div className="hidden md:flex items-center justify-between gap-x-5 py-1.5 text-xs">
          <div className="flex items-center gap-x-4 min-w-0">
            <a
              href={BUSINESS.address.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`min-h-[40px] inline-flex items-center gap-1.5 text-[#FAF8F5]/85 hover:text-[#EAD8B3] transition-colors ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
              title={t(BUSINESS.address.fullLocalized)}
            >
              <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span className="font-medium whitespace-nowrap">
                {t(BUSINESS.address.localized)}
              </span>
            </a>

            <span className="hidden lg:inline text-[#C5A059]/40" aria-hidden="true">
              •
            </span>

            <span
              className={`hidden lg:inline-flex items-center font-bold text-[#EAD8B3] whitespace-nowrap ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {t(UI.topStrip.freeVisitBadge)}
            </span>
          </div>

          <div className="flex items-center gap-3.5 ms-auto shrink-0">
            <a
              href={BUSINESS.phone.telHref}
              className="min-h-[40px] inline-flex items-center gap-1.5 text-[#EAD8B3] hover:text-[#FFFFFF] font-bold transition-colors whitespace-nowrap shrink-0"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span className="font-cairo">{t(BUSINESS.phone.callLabel)}:</span>
              <span dir="ltr" className="font-cairo tabular-nums text-[#FFFFFF]">
                {BUSINESS.phone.displayIntl}
              </span>
            </a>

            <span className="text-[#FAF8F5]/20" aria-hidden="true">
              |
            </span>

            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C5A059] hover:bg-[#EAD8B3] text-[#171513] font-extrabold transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span className={isRtl ? 'leading-[1.8]' : ''}>
                {t(UI.topStrip.whatsappShort)}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
