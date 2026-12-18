import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const OPTIONS = [
  { id: 'ar', label: 'العربية', name: 'Arabic' },
  { id: 'en', label: 'English', name: 'English' },
];

// Compact on phones so the logo, this switch and the menu button always fit on
// one line (the old version pushed the menu button off-screen in English).
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / اللغة"
      className="inline-flex shrink-0 items-center gap-0 rounded-xl border-2 border-[#C5A059] bg-[#171513] p-0.5 shadow-md sm:rounded-2xl sm:p-1"
    >
      <Globe className="ms-2 me-0.5 hidden h-4 w-4 shrink-0 text-[#C5A059] sm:block" aria-hidden="true" />
      {OPTIONS.map((option) => {
        const selected = lang === option.id;
        return (
          <button
            key={option.id}
            type="button"
            lang={option.id}
            onClick={() => setLang(option.id)}
            aria-pressed={selected}
            aria-label={option.name}
            className={`min-h-[38px] min-w-[44px] cursor-pointer whitespace-nowrap rounded-lg px-2 text-[11px] font-extrabold transition-colors min-[380px]:px-2.5 min-[380px]:text-xs sm:min-h-[44px] sm:min-w-[64px] sm:rounded-xl sm:px-4 sm:text-base ${
              selected
                ? 'bg-[#C5A059] text-[#171513] shadow-xs'
                : 'bg-transparent text-[#EAD8B3] hover:bg-[#2A2622]'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
