import { AlertCircle, MessageCircle, PackageOpen, RefreshCw } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { getWhatsAppUrl } from '../data/business';
import { UI } from '../data/translations';

export function GridSkeleton({ count = 6 }) {
  const { t } = useLanguage();
  return (
    <div
      role="status"
      aria-label={t(UI.live.loading)}
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-[#C5A059]/20 bg-white overflow-hidden animate-pulse"
        >
          <div className="aspect-[4/3] bg-[#F3EFE8]" />
          <div className="p-6 space-y-3">
            <div className="h-3 w-1/3 rounded bg-[#F3EFE8]" />
            <div className="h-5 w-4/5 rounded bg-[#F3EFE8]" />
            <div className="h-3 w-full rounded bg-[#F3EFE8]" />
            <div className="h-3 w-2/3 rounded bg-[#F3EFE8]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function Panel({ icon: Icon, title, text, children }) {
  const { isRtl } = useLanguage();
  return (
    <div className="max-w-xl mx-auto text-center p-8 sm:p-10 rounded-2xl bg-white border-2 border-[#C5A059]/40 space-y-4">
      <div className="w-14 h-14 mx-auto rounded-full bg-[#0F5C4E] text-[#EAD8B3] flex items-center justify-center">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className={`text-lg sm:text-xl font-extrabold text-[#1A1816] ${isRtl ? 'leading-[2.1]' : ''}`}>
        {title}
      </h3>
      <p className={`text-sm text-[#52525B] ${isRtl ? 'leading-[2.1]' : 'leading-relaxed'}`}>{text}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">{children}</div>
    </div>
  );
}

function WhatsAppButton() {
  const { lang, t } = useLanguage();
  return (
    <a
      href={getWhatsAppUrl(lang)}
      target="_blank"
      rel="noopener noreferrer"
      className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-white border border-[#C5A059] font-extrabold text-sm transition-colors"
    >
      <MessageCircle className="w-4 h-4" />
      {t(UI.live.whatsappBtn)}
    </a>
  );
}

export function ErrorPanel({ onRetry }) {
  const { t } = useLanguage();
  return (
    <Panel icon={AlertCircle} title={t(UI.live.errorTitle)} text={t(UI.live.errorText)}>
      <button
        type="button"
        onClick={onRetry}
        className="min-h-[46px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#1A1816] text-[#EAD8B3] font-extrabold text-sm cursor-pointer"
      >
        <RefreshCw className="w-4 h-4" />
        {t(UI.live.retry)}
      </button>
      <WhatsAppButton />
    </Panel>
  );
}

export function EmptyPanel({ kind = 'products' }) {
  const { t } = useLanguage();
  const isWork = kind === 'work';
  return (
    <Panel
      icon={PackageOpen}
      title={t(isWork ? UI.live.emptyWorkTitle : UI.live.emptyProductsTitle)}
      text={t(isWork ? UI.live.emptyWorkText : UI.live.emptyProductsText)}
    >
      <WhatsAppButton />
    </Panel>
  );
}
