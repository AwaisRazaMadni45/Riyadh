import { useState } from 'react';
import { EmptyPanel, ErrorPanel, GridSkeleton } from '../components/DataStates';
import { ScrollReveal } from '../components/ScrollReveal';
import { SectionHeader } from '../components/SectionHeader';
import { WorkCard } from '../components/WorkCard';
import { WorkLightbox } from '../components/WorkLightbox';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/SiteDataContext';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';

export function GalleryPage() {
  const { t, isRtl } = useLanguage();
  const { work: RECENT_WORK, status, failed, reload } = useSiteData();
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const items =
    filter === 'all'
      ? RECENT_WORK
      : RECENT_WORK.filter((item) => item.categoryId === filter);

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeader
          asH1
          pill={t(UI.galleryPage.pill)}
          headingPrefix={t(UI.galleryPage.headingA)}
          headingHighlight={t(UI.galleryPage.headingEmerald)}
          highlightTone="emerald"
          subtitle={t(UI.galleryPage.sub)}
        />

        <div className="w-full max-w-full overflow-x-auto no-scrollbar pb-1">
          <div className="inline-flex sm:flex sm:flex-wrap gap-2 p-2 rounded-2xl bg-[#F3EFE8] border border-[#C5A059]/30">
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setActiveIndex(null);
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isRtl ? 'leading-[2.1]' : ''
              } ${
                filter === 'all'
                  ? 'bg-gradient-to-r from-[#0F5C4E] to-[#0B463B] text-[#FAF8F5] border-2 border-[#C5A059]'
                  : 'bg-white/85 text-[#1A1816] hover:bg-white'
              }`}
            >
              {t(UI.productsPage.allFilter)} ({RECENT_WORK.length})
            </button>

            {CATEGORIES.map((cat) => {
              const count = RECENT_WORK.filter((w) => w.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setFilter(cat.id);
                    setActiveIndex(null);
                  }}
                  className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isRtl ? 'leading-[2.1]' : ''
                  } ${
                    filter === cat.id
                      ? 'bg-gradient-to-r from-[#0F5C4E] to-[#0B463B] text-[#FAF8F5] border-2 border-[#C5A059]'
                      : 'bg-white/85 text-[#1A1816] hover:bg-white'
                  }`}
                >
                  {t(cat.title)} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {status === 'loading' ? (
<GridSkeleton />
) : failed.work ? (
<ErrorPanel onRetry={reload} />
) : items.length === 0 ? (
<EmptyPanel kind="work" />
) : (
<div key={filter} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {items.map((item, idx) => (
            <ScrollReveal
              key={item.id}
              delayMs={(idx % 3) * 80}
              className="flex"
            >
              <div className="w-full flex flex-col">
                <WorkCard
                  item={item}
                  onOpen={() => setActiveIndex(idx)}
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
)}
      </div>

      <WorkLightbox
        items={items}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
      />
    </div>
  );
}
