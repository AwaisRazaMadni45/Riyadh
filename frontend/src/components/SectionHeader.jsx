import { useLanguage } from '../context/LanguageContext';

export function SectionHeader({
  pill,
  headingPrefix,
  headingHighlight,
  highlightTone = 'gold',
  subtitle,
  align = 'start',
  dark = false,
  asH1 = false,
}) {
  const Heading = asH1 ? 'h1' : 'h2';
  const { isRtl } = useLanguage();

  const isCenter = align === 'center';

  const kickerColor =
    highlightTone === 'gold'
      ? dark
        ? 'text-[#EAD8B3]'
        : 'text-[#9A7835]'
      : dark
        ? 'text-[#A7E2D4]'
        : 'text-[#0F5C4E]';

  const highlightTextClass =
    highlightTone === 'gold'
      ? dark
        ? 'text-[#EAD8B3]'
        : 'text-[#C5A059]'
      : dark
        ? 'text-[#5EEAD4]'
        : 'text-[#0F5C4E]';

  return (
    <div
      className={`flex flex-col gap-3 ${
        isCenter ? 'items-center text-center mx-auto max-w-3xl' : 'items-start text-start max-w-3xl'
      }`}
    >
      <div
        className={`inline-flex items-center gap-3 text-xs sm:text-sm font-bold ${kickerColor} ${
          isRtl ? 'leading-[2.1]' : 'tracking-[0.14em] uppercase'
        }`}
      >
        <span className="h-[1.5px] w-7 bg-[#C5A059] shrink-0" aria-hidden="true" />
        <span>{pill}</span>
        {isCenter && (
          <span className="h-[1.5px] w-7 bg-[#C5A059] shrink-0" aria-hidden="true" />
        )}
      </div>

      <Heading
        className={`text-2xl sm:text-3xl lg:text-[2.45rem] font-extrabold ${
          dark ? 'text-[#FFFFFF]' : 'text-[#1A1816]'
        } ${isRtl ? 'leading-[1.85]' : 'font-luxury-serif leading-[1.18] tracking-tight'}`}
      >
        <span>{headingPrefix} </span>
        {headingHighlight && (
          <span className={`${highlightTextClass} ${!isRtl ? 'italic font-semibold' : ''}`}>
            {headingHighlight}
          </span>
        )}
      </Heading>

      {subtitle && (
        <p
          className={`text-sm sm:text-base max-w-2xl ${
            dark ? 'text-[#FAF8F5]/80' : 'text-[#524E4A]'
          } ${isRtl ? 'leading-[2.1]' : 'leading-relaxed'}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
