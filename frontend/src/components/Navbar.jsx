import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { LanguageToggle } from './LanguageToggle';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS } from '../data/business';
import { PAGE_PATHS } from '../data/routes';
import { NAV_LABELS } from '../data/translations';

const PAGES = ['home', 'products', 'gallery', 'about', 'quote', 'contact'];

export function Navbar({ currentPage, onNavigate }) {
  const { t, isRtl } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FFFFFF]/96 backdrop-blur-md border-b border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-1.5 min-[380px]:gap-2.5 sm:gap-6 h-[68px] sm:h-[72px]">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            aria-label={t(BUSINESS.brandName)}
            className="min-h-[44px] flex items-center gap-1.5 sm:gap-2.5 text-start cursor-pointer whitespace-nowrap min-w-0 flex-1 overflow-hidden lg:flex-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A059] rounded-md"
          >
            <span
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#171513] border border-[#C5A059] flex max-[379px]:hidden items-center justify-center text-[#EAD8B3] font-extrabold text-base sm:text-lg shrink-0 ${
                isRtl ? 'font-cairo' : 'font-luxury-serif'
              }`}
              aria-hidden="true"
            >
              {isRtl ? 'س' : 'R'}
            </span>
            <span className="flex flex-col min-w-0 overflow-hidden">
              <span
                className={`font-extrabold text-[13px] min-[380px]:text-[15px] sm:text-xl text-[#171513] truncate ${
                  isRtl ? 'leading-[1.7]' : 'font-luxury-serif leading-tight tracking-tight'
                }`}
              >
                {t(BUSINESS.brandShort)}
              </span>
              <span
                className={`hidden min-[400px]:block text-[10.5px] sm:text-xs font-bold text-[#9A7835] truncate ${
                  isRtl ? 'leading-[1.7]' : 'leading-tight'
                }`}
              >
                {t(BUSINESS.brandTagline)}
              </span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {PAGES.map((page) => {
              const active = currentPage === page;
              return (
                <a
                  key={page}
                  href={PAGE_PATHS[page]}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(page);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`relative min-h-[44px] inline-flex items-center py-1 text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isRtl ? 'leading-[2.1]' : 'tracking-wide'
                  } ${
                    active
                      ? 'text-[#9A7835]'
                      : 'text-[#171513]/80 hover:text-[#C5A059]'
                  }`}
                >
                  {t(NAV_LABELS[page])}
                  {active && (
                    <span
                      className="absolute inset-x-0 bottom-0.5 h-[2px] bg-[#C5A059]"
                      aria-hidden="true"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <LanguageToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#C5A059]/40 bg-[#FFFFFF] text-[#171513] hover:border-[#C5A059] transition-colors cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-[#FFFFFF] border-t border-[#C5A059]/25 px-4 py-4 shadow-lg">
          <nav className="flex flex-col gap-1.5" aria-label="Mobile navigation">
            {PAGES.map((page) => {
              const active = currentPage === page;
              return (
                <a
                  key={page}
                  href={PAGE_PATHS[page]}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(page);
                  }}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center w-full min-h-[44px] text-start px-4 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    isRtl ? 'leading-[2.1]' : ''
                  } ${
                    active
                      ? 'bg-[#1A1816] text-[#EAD8B3] border border-[#C5A059]/60'
                      : 'text-[#1A1816] hover:bg-[#FAF8F5]'
                  }`}
                >
                  {t(NAV_LABELS[page])}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
