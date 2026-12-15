import {
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { hrefFor } from '../data/routes';
import { UI } from '../data/translations';

export function Footer({ onNavigate }) {
  const { lang, t, isRtl } = useLanguage();
  const [legalModal, setLegalModal] = useState(null);

  const handleNav = (page, category) => {
    onNavigate(page, category);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const leftQuickLinks = [
    { label: t(UI.footer.linksLeft.catalog), page: 'products' },
    { label: t(UI.footer.linksLeft.fabrics), page: 'products', category: 'sheer-chiffon' },
    {
      label: t(UI.footer.linksLeft.curtainService),
      page: 'products',
      category: 'blackout-velvet',
    },
    { label: t(UI.footer.linksLeft.aboutUs), page: 'about' },
    { label: t(UI.footer.linksLeft.contact), page: 'contact' },
  ];

  const rightQuickLinks = [
    { label: t(UI.footer.linksRight.gallery), page: 'gallery' },
    {
      label: t(UI.footer.linksRight.sofaMajlis),
      page: 'products',
      category: 'arabic-majlis',
    },
    {
      label: t(UI.footer.linksRight.upholstery),
      page: 'products',
      category: 'sofa-upholstery',
    },
    { label: t(UI.footer.linksRight.freeMeasurement), page: 'quote' },
    { label: t(UI.footer.linksRight.faq), page: 'about' },
  ];

  const headingClass = `text-sm font-extrabold text-[#C5A059] mb-3.5 ${
    isRtl ? 'leading-[2.1]' : 'tracking-[0.08em] uppercase font-cairo'
  }`;

  return (
    <footer className="bg-[#171513] text-[#FAF8F5] border-t border-[#2A2622]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 text-start">
          <div>
            <h3 className={headingClass}>{t(UI.footer.aboutHeading)}</h3>
            <p
              className={`text-sm text-[#D6D0C8] ${
                isRtl ? 'leading-[2.05]' : 'leading-relaxed'
              }`}
            >
              {t(UI.footer.aboutText)}
            </p>
          </div>

          <div>
            <h3 className={headingClass}>{t(UI.footer.quickLinks)}</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              <ul className="space-y-0.5">
                {leftQuickLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={hrefFor(item.page, item.category)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.page, item.category);
                      }}
                      className={`py-1.5 inline-flex items-center text-start text-sm text-[#EAE5DD] hover:text-[#C5A059] transition-colors cursor-pointer ${
                        isRtl ? 'leading-[2]' : 'leading-snug'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              <ul className="space-y-0.5">
                {rightQuickLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={hrefFor(item.page, item.category)}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNav(item.page, item.category);
                      }}
                      className={`py-1.5 inline-flex items-center text-start text-sm text-[#EAE5DD] hover:text-[#C5A059] transition-colors cursor-pointer ${
                        isRtl ? 'leading-[2]' : 'leading-snug'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className={headingClass}>{t(UI.footer.contactTitle)}</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={BUSINESS.phone.telHref}
                  className="py-1 inline-flex items-center gap-2.5 text-[#FAF8F5] hover:text-[#C5A059] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span dir="ltr" className="font-cairo font-semibold tabular-nums">
                    {BUSINESS.phone.displayIntl}
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={getWhatsAppUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 inline-flex items-center gap-2.5 text-[#FAF8F5] hover:text-[#25D366] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className={isRtl ? 'leading-[2]' : ''}>
                    {t(UI.topStrip.whatsappShort)} —{' '}
                    <span dir="ltr" className="font-cairo tabular-nums">
                      {BUSINESS.phone.displayLocal}
                    </span>
                  </span>
                </a>
              </li>

              <li>
                <a
                  href={BUSINESS.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 flex items-start gap-2.5 text-[#D6D0C8] hover:text-[#C5A059] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
                  <span className={isRtl ? 'leading-[2]' : 'leading-relaxed'}>
                    {isRtl
                      ? 'المرسلات، 2833 طريق الملك عبد الله، الرياض 12444، السعودية'
                      : 'Al-Mursalat, 2833 King Abdullah Rd, Riyadh 12444, Saudi Arabia'}
                  </span>
                </a>
              </li>

              <li className="py-1 flex items-start gap-2.5 text-[#D6D0C8]">
                <Clock className="w-4 h-4 text-[#C5A059] mt-1 shrink-0" />
                <span className={isRtl ? 'leading-[2]' : 'leading-relaxed'}>
                  {t(UI.footer.workingHoursShort)}
                </span>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className={headingClass}>{t(UI.footer.linksRight.freeMeasurement)}</h3>
            </div>

            <a
              href={getWhatsAppUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#FFFFFF] font-extrabold text-sm transition-colors inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              {t(UI.floating.whatsapp)}
            </a>

            <div className="flex items-center gap-2.5 pt-0.5">
              <a
                href={getWhatsAppUrl(lang)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-lg border border-[#2A2622] hover:border-[#25D366] text-[#D6D0C8] hover:text-[#25D366] inline-flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                  aria-hidden="true"
                >
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>

              {BUSINESS.social.instagram && (
              <a
                href={BUSINESS.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-lg border border-[#2A2622] hover:border-[#C5A059] text-[#D6D0C8] hover:text-[#C5A059] inline-flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              )}

              {BUSINESS.social.facebook && (
              <a
                href={BUSINESS.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-lg border border-[#2A2622] hover:border-[#C5A059] text-[#D6D0C8] hover:text-[#C5A059] inline-flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                  aria-hidden="true"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              )}

              {BUSINESS.social.x && (
              <a
                href={BUSINESS.social.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X (Twitter)"
                className="w-10 h-10 rounded-lg border border-[#2A2622] hover:border-[#C5A059] text-[#D6D0C8] hover:text-[#C5A059] inline-flex items-center justify-center transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-[18px] h-[18px]"
                  aria-hidden="true"
                >
                  <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
                  <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
                </svg>
              </a>
              )}
            </div>
          </div>
        </div>

        <div
          className={`pt-6 pb-16 sm:pb-0 border-t border-[#2A2622] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#A69F95] ${
            isRtl ? 'sm:ps-20' : 'sm:pe-20'
          }`}
        >
          <p
            className={
              isRtl
                ? 'leading-[2.1] text-center sm:text-start'
                : 'text-center sm:text-start'
            }
          >
            {t(UI.footer.rights)}
          </p>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className={`min-h-[40px] inline-flex items-center text-[#D6D0C8] hover:text-[#C5A059] transition-colors cursor-pointer whitespace-nowrap ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {t(UI.footer.privacyPolicy)}
            </button>
            <span className="text-[#2A2622]" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => setLegalModal('terms')}
              className={`min-h-[40px] inline-flex items-center text-[#D6D0C8] hover:text-[#C5A059] transition-colors cursor-pointer whitespace-nowrap ${
                isRtl ? 'leading-[2.1]' : ''
              }`}
            >
              {t(UI.footer.termsOfService)}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLegalModal(null)}
          className="fixed inset-0 z-50 bg-[#0F0E0D]/80 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl bg-[#FFFFFF] text-[#171513] border-2 border-[#C5A059] shadow-2xl p-6 sm:p-7 space-y-4"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#171513]/10 pb-3">
              <h4
                className={`text-lg font-extrabold text-[#171513] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {legalModal === 'privacy'
                  ? t(UI.footer.privacyPolicy)
                  : t(UI.footer.termsOfService)}
              </h4>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                aria-label={t(UI.galleryPage.close)}
                className="w-10 h-10 rounded-full bg-[#FAF8F5] hover:bg-[#171513] text-[#171513] hover:text-[#FFFFFF] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p
              className={`text-sm text-[#4A4642] ${
                isRtl ? 'leading-[2.1]' : 'leading-relaxed'
              }`}
            >
              {legalModal === 'privacy'
                ? t(UI.footer.privacyBody)
                : t(UI.footer.termsBody)}
            </p>
          </div>
        </div>
      )}
    </footer>
  );
}
