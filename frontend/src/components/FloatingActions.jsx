import { MessageCircle, Phone } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';

export function FloatingActions() {
  const { lang, t, isRtl } = useLanguage();

  return (
    <>
      {/* Phones: a full-width bar at the bottom, so it never covers page content */}
      <div
        className="sm:hidden fixed inset-x-0 bottom-0 z-[60] flex gap-2 px-3 pt-2 bg-[#FFFFFF]/95 backdrop-blur-md border-t border-[#C5A059]/40 shadow-[0_-8px_24px_rgba(0,0,0,0.12)]"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
        aria-label="Quick Contact Actions"
      >
        <a
          href={getWhatsAppUrl(lang)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${t(UI.floating.whatsapp)} ${BUSINESS.phone.displayIntl}`}
          className="flex-1 min-h-[46px] rounded-xl inline-flex items-center justify-center gap-2 bg-[#25D366] active:bg-[#1EBE5D] text-[#FFFFFF] text-[15px] font-extrabold shadow-md"
        >
          <MessageCircle className="w-5 h-5" />
          {t(UI.floating.whatsapp)}
        </a>
        <a
          href={BUSINESS.phone.telHref}
          aria-label={`${t(BUSINESS.phone.callLabel)} ${BUSINESS.phone.displayIntl}`}
          className="flex-1 min-h-[46px] rounded-xl inline-flex items-center justify-center gap-2 bg-[#171513] active:bg-[#2A2622] text-[#EAD8B3] border-2 border-[#C5A059] text-[15px] font-extrabold shadow-md"
        >
          <Phone className="w-5 h-5 text-[#C5A059]" />
          {t(UI.floating.call)}
        </a>
      </div>

      {/* Tablets and computers: floating round buttons */}
      <div
        className={`hidden sm:flex fixed bottom-5 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-50 flex-col items-center gap-3 ${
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
          className="w-14 h-14 rounded-full inline-flex items-center justify-center bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] shadow-xl shadow-black/25 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
        >
          <MessageCircle className="w-6 h-6" />
        </a>

        <a
          href={BUSINESS.phone.telHref}
          title={t(UI.floating.call)}
          aria-label={`${t(BUSINESS.phone.callLabel)} ${BUSINESS.phone.displayIntl}`}
          className="w-14 h-14 rounded-full inline-flex items-center justify-center bg-[#171513] hover:bg-[#2A2622] text-[#C5A059] border-2 border-[#C5A059] shadow-xl shadow-black/30 transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] focus-visible:ring-offset-2"
        >
          <Phone className="w-5 h-5 text-[#C5A059]" />
        </a>
      </div>
    </>
  );
}
