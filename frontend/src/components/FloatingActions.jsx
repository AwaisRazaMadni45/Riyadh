import { Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';

export function FloatingActions() {
  const { lang, t, isRtl } = useLanguage();

  return (
    <div
      className={`fixed bottom-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex flex-col items-center gap-3 ${
        isRtl ? 'left-5' : 'right-5'
      }`}
      aria-label="Quick Contact Actions"
    >
      <a
        href={getWhatsAppUrl(lang)}
        target="_blank"
        rel="noopener noreferrer"
        title={t(UI.floating.whatsapp)}
        aria-label={`${t(UI.floating.whatsapp)} ${BUSINESS.phone.displayIntl}`}
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] shadow-xl shadow-black/25 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      </a>

      <a
        href={BUSINESS.phone.telHref}
        title={t(UI.floating.call)}
        aria-label={`${t(BUSINESS.phone.callLabel)} ${BUSINESS.phone.displayIntl}`}
        className="w-13 h-13 sm:w-14 sm:h-14 rounded-full inline-flex items-center justify-center bg-[#171513] hover:bg-[#2A2622] text-[#C5A059] border-2 border-[#C5A059] shadow-xl shadow-black/30 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
      >
        <Phone className="w-5 h-5 text-[#C5A059]" />
      </a>
    </div>
  );
}
