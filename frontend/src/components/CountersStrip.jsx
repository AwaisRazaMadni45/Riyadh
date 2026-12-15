import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, } from '../data/business';
import { UI } from '../data/translations';

function AnimatedNumber({
  target,
  suffix,
  active,
}) {
  const [display, setDisplay] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return target;
    }
    return 0;
  });

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplay(target);
      return;
    }

    let rafId = 0;
    const duration = 1200;
    const startTime = performance.now();

    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <span dir="ltr" className="inline-block font-cairo font-extrabold tabular-nums">
      {display.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function CountersStrip() {
  const { t, isRtl } = useLanguage();
  const containerRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (BUSINESS.stats.length === 0) return null;

  return (
    <section
      ref={containerRef}
      aria-label={t(UI.extras.countersPill)}
      className="py-12 sm:py-14 px-4 sm:px-6 lg:px-8 bg-[#F4EFE6] text-[#1A1816] border-y border-[#C5A059]/35"
    >
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center">
          <span
            className={`inline-flex items-center px-4 py-1 rounded-full bg-[#FFFFFF] border border-[#C5A059]/50 text-[#9A7835] text-xs sm:text-sm font-bold shadow-2xs ${
              isRtl ? 'leading-[2.1]' : ''
            }`}
          >
            {t(UI.extras.countersPill)}
          </span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {BUSINESS.stats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center justify-center text-center p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] border border-[#C5A059]/35 hover:border-[#C5A059] shadow-xs hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="text-3xl sm:text-4xl lg:text-5xl text-[#C5A059]">
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  active={inView}
                />
              </div>
              <p
                className={`mt-2 text-xs sm:text-sm font-bold text-[#1A1816] ${
                  isRtl ? 'leading-[2.1]' : 'leading-snug'
                }`}
              >
                {t(stat.label)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
