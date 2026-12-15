import { Globe } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const OPTIONS = [
  { id: 'ar', label: 'العربية', name: 'Arabic' },
  { id: 'en', label: 'English', name: 'English' },
];

// Large, high-contrast language switch that stays visible on phones.
export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / اللغة"
      className="inline-flex items-center gap-1 p-1 rounded-2xl bg-[#171513] border-2 border-[#C5A059] shadow-md"
    >
      <Globe className="w-4 h-4 text-[#C5A059] ms-2 me-0.5 shrink-0 hidden sm:block" aria-hidden="true" />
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
            className={`min-h-[44px] min-w-[64px] px-3 sm:px-4 rounded-xl text-sm sm:text-base font-extrabold whitespace-nowrap transition-colors cursor-pointer ${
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
