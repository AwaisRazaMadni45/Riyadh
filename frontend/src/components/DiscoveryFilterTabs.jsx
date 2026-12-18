import { useLanguage } from '../context/LanguageContext';
import { getImage } from '../data/images';
import { UI } from '../data/translations';

export const TAB_CATEGORY_MAP = {
  'wave-curtains': ['blackout-velvet', 'roller-automatic'],
  'blackout-sheer': ['blackout-velvet', 'sheer-chiffon'],
  'arabic-majlis': ['arabic-majlis'],
  'lshape-american': ['modern-lshape'],
  upholstery: ['sofa-upholstery'],
};

export function getTabForCategory(
  categoryId
) {
  if (categoryId === 'blackout-velvet' || categoryId === 'roller-automatic') {
    return 'wave-curtains';
  }
  if (categoryId === 'sheer-chiffon') return 'blackout-sheer';
  if (categoryId === 'arabic-majlis') return 'arabic-majlis';
  if (categoryId === 'modern-lshape') return 'lshape-american';
  return 'upholstery';
}

const ORDERED_TABS = [
  'all',
  'wave-curtains',
  'blackout-sheer',
  'arabic-majlis',
  'lshape-american',
  'upholstery',
  'recent-work',
];

const CIRCLE_PREVIEW_IMAGE = {
  all: 'heroMain',
  'wave-curtains': 'prod-bv-1',
  'blackout-sheer': 'cat-sheer-chiffon',
  'arabic-majlis': 'cat-arabic-majlis',
  'lshape-american': 'cat-modern-lshape',
  upholstery: 'cat-sofa-upholstery',
  'recent-work': 'cat-roller-automatic',
};

export function DiscoveryFilterTabs({
  activeTab,
  onChange,
  counts,
  showVisualCircles = false,
  showRecentWork = true,
}) {
  const { t, isRtl } = useLanguage();
  const tabs = showRecentWork
    ? ORDERED_TABS
    : ORDERED_TABS.filter((tabId) => tabId !== 'recent-work');

  return (
    <div className="space-y-6">
      {showVisualCircles && (
        <div className="w-full max-w-full overflow-x-auto no-scrollbar py-2">
          <div className="inline-flex min-w-full lg:grid lg:grid-cols-6 items-start gap-4 sm:gap-5 px-1">
            {tabs.map((tabId) => {
              const isActive = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => onChange(tabId)}
                  aria-pressed={isActive}
                  className="group flex flex-col items-center gap-2.5 min-w-[92px] sm:min-w-[108px] lg:min-w-0 cursor-pointer focus-visible:outline-none"
                >
                  <div
                    className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden transition-all duration-300 ${
                      isActive
                        ? 'ring-2 ring-[#C5A059] ring-offset-4 ring-offset-[#FFFFFF] shadow-lg scale-[1.03]'
                        : 'ring-1 ring-[#C5A059]/35 ring-offset-2 ring-offset-[#FFFFFF] group-hover:ring-[#C5A059] group-hover:shadow-md'
                    }`}
                  >
                    <img
                      src={getImage(CIRCLE_PREVIEW_IMAGE[tabId])}
                      alt={t(UI.discovery.tabs[tabId])}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div
                      className={`absolute inset-0 transition-opacity duration-200 ${
                        isActive
                          ? 'bg-[#1A1816]/10'
                          : 'bg-[#1A1816]/15 group-hover:bg-[#1A1816]/5'
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <span
                    className={`text-xs sm:text-[13px] font-bold text-center transition-colors whitespace-nowrap ${
                      isRtl ? 'leading-[1.9]' : 'leading-snug'
                    } ${
                      isActive
                        ? 'text-[#9A7835]'
                        : 'text-[#1A1816]/85 group-hover:text-[#9A7835]'
                    }`}
                  >
                    {t(UI.discovery.tabs[tabId])}
                  </span>

                  <span
                    className={`h-0.5 rounded-full transition-all duration-200 ${
                      isActive ? 'w-8 bg-[#C5A059]' : 'w-0 bg-transparent'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="w-full max-w-full overflow-x-auto no-scrollbar pb-1">
        <div
          role="tablist"
          aria-label="Category filter tabs"
          className="inline-flex min-w-full sm:min-w-0 items-center gap-2 p-1.5 rounded-2xl bg-[#FAF8F5] border border-[#C5A059]/30"
        >
          {tabs.map((tabId) => {
            const isActive = activeTab === tabId;
            const count = counts?.[tabId];
            return (
              <button
                key={tabId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChange(tabId)}
                className={`min-h-[44px] inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] ${
                  isRtl ? 'leading-[2.1]' : ''
                } ${
                  isActive
                    ? 'bg-[#1A1816] text-[#EAD8B3] border border-[#C5A059] shadow-sm'
                    : 'bg-[#FFFFFF] text-[#1A1816]/85 border border-transparent hover:border-[#C5A059]/50 hover:text-[#9A7835]'
                }`}
              >
                <span>{t(UI.discovery.tabs[tabId])}</span>
                {typeof count === 'number' && (
                  <span
                    className={`text-[11px] font-cairo font-bold tabular-nums ${
                      isActive ? 'text-[#C5A059]' : 'text-[#8C857D]'
                    }`}
                  >
                    ({count})
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
