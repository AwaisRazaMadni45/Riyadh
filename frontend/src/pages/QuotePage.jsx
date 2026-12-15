import { Check, Copy, MessageCircle, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { SectionHeader } from '../components/SectionHeader';
import { useLanguage } from '../context/LanguageContext';
import { BUSINESS, getWhatsAppUrl } from '../data/business';
import { CATEGORIES } from '../data/catalog';
import { UI } from '../data/translations';
import { API_ENABLED, apiRequest } from '../lib/api';

export function QuotePage({ initialCategory, prefillProduct }) {
  const { lang, t, isRtl } = useLanguage();

  const [selectedCategory, setSelectedCategory] = useState(
    initialCategory ?? 'blackout-velvet'
  );
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [district, setDistrict] = useState('');
  const [dimensions, setDimensions] = useState('');
  const [fabricTier, setFabricTier] = useState(UI.quotePage.fabricTiers[0].id);
  const [notes, setNotes] = useState(prefillProduct ? prefillProduct : '');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (prefillProduct) {
      setNotes(prefillProduct);
    }
  }, [prefillProduct]);

  const activeCategory =
    CATEGORIES.find((c) => c.id === selectedCategory) ?? CATEGORIES[0];

  const activeTierObj =
    UI.quotePage.fabricTiers.find((ft) => ft.id === fabricTier) ??
    UI.quotePage.fabricTiers[0];

  const toggleExtra = (arabicExact) => {
    setSelectedExtras((prev) =>
      prev.includes(arabicExact)
        ? prev.filter((item) => item !== arabicExact)
        : [...prev, arabicExact]
    );
  };

  const buildSummaryText = () => {
    const extrasLine =
      selectedExtras.length > 0 ? selectedExtras.join('، ') : '-';

    if (lang === 'ar') {
      return [
        `السلام عليكم ${BUSINESS.contactPerson.ar}، أرغب بطلب تسعيرة وقياس منزلي مجاني:`,
        `• القسم: ${activeCategory.title.ar}`,
        selectedExtras.length > 0 ? `• خدمات إضافية: ${extrasLine}` : null,
        `• مستوى القماش: ${activeTierObj.ar}`,
        dimensions ? `• المقاس التقريبي: ${dimensions}` : null,
        district ? `• الحي في الرياض: ${district}` : null,
        customerName ? `• الاسم: ${customerName}` : null,
        customerPhone ? `• رقم الجوال: ${customerPhone}` : null,
        notes ? `• ملاحظات / التصميم: ${notes}` : null,
      ]
        .filter(Boolean)
        .join('\n');
    }

    return [
      `Hello ${BUSINESS.contactPerson.en}, I would like a free quote & home measurement:`,
      `• Category: ${activeCategory.title.en}`,
      selectedExtras.length > 0 ? `• Extra Services: ${extrasLine}` : null,
      `• Fabric Tier: ${activeTierObj.en}`,
      dimensions ? `• Approx. Size: ${dimensions}` : null,
      district ? `• Riyadh District: ${district}` : null,
      customerName ? `• Name: ${customerName}` : null,
      customerPhone ? `• Mobile: ${customerPhone}` : null,
      notes ? `• Notes / Design: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const summaryText = buildSummaryText();
  const whatsappHref = getWhatsAppUrl(lang, summaryText);

  const phoneForApi = customerPhone.replace(/[\s()-]/g, '');
  const canSaveLead = API_ENABLED && customerName.trim().length >= 2 && /^\+?\d{7,15}$/.test(phoneForApi);

  const saveLead = () => {
    if (!canSaveLead) return;
    apiRequest('/api/contact', {
      method: 'POST',
      keepalive: true,
      body: {
        type: 'quote',
        name: customerName,
        phone: phoneForApi,
        message: summaryText.slice(0, 2000),
        service: selectedCategory,
        area: district,
        language: lang,
      },
    }).catch(() => {});
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
    }
  };

  return (
    <div className="bg-[#FAF8F5] py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeader
          asH1
          pill={t(UI.quotePage.pill)}
          headingPrefix={t(UI.quotePage.headingA)}
          headingHighlight={t(UI.quotePage.headingGold)}
          highlightTone="gold"
          subtitle={t(UI.quotePage.sub)}
        />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#1A1816]/10 shadow-xs space-y-5">
              <h2
                className={`text-lg sm:text-xl font-extrabold text-[#1A1816] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(UI.quotePage.selectCategory)}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategory(cat.id)}
                      aria-pressed={isSelected}
                      className={`text-start p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col gap-1.5 ${
                        isSelected
                          ? 'bg-[#0F5C4E] text-[#FAF8F5] border-[#C5A059] shadow-md'
                          : 'bg-[#FAF8F5] text-[#1A1816] border-[#1A1816]/10 hover:border-[#C5A059]/60'
                      }`}
                    >
                      <span
                        className={`text-sm sm:text-base font-extrabold ${
                          isSelected ? 'text-[#E8D5AE]' : 'text-[#1A1816]'
                        } ${isRtl ? 'leading-[2.1]' : ''}`}
                      >
                        {t(cat.title)}
                      </span>
                      <span
                        className={`text-xs ${
                          isSelected ? 'text-[#FAF8F5]/85' : 'text-[#52525B]'
                        } ${isRtl ? 'leading-[2.1]' : 'leading-relaxed'}`}
                      >
                        {t(cat.description)}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-4 border-t border-[#1A1816]/10 space-y-3">
                <p
                  className={`text-sm font-bold text-[#0F5C4E] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.quotePage.extraOptional)}
                </p>
                <div className="flex flex-wrap gap-2">
                  {BUSINESS.extraServices.map((srv) => {
                    const active = selectedExtras.includes(srv.arabicExact);
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => toggleExtra(srv.arabicExact)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-cairo font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#C5A059] text-[#1A1816] border-[#C5A059]'
                            : 'bg-[#FAF8F5] text-[#1A1816] border-[#1A1816]/15 hover:border-[#C5A059]'
                        }`}
                      >
                        {srv.arabicExact}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-[#1A1816]/10 shadow-xs space-y-5">
              <h2
                className={`text-lg sm:text-xl font-extrabold text-[#1A1816] ${
                  isRtl ? 'leading-[2.1]' : ''
                }`}
              >
                {t(UI.quotePage.yourDetails)}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(UI.quotePage.nameLabel)}
                  </span>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t(UI.quotePage.namePlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(UI.quotePage.phoneLabel)}
                  </span>
                  <input
                    type="tel"
                    dir="ltr"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder={t(UI.quotePage.phonePlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816] font-cairo tabular-nums"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(UI.quotePage.districtLabel)}
                  </span>
                  <input
                    type="text"
                    value={district}
                    onChange={(e) => setDistrict(e.target.value)}
                    placeholder={t(UI.quotePage.districtPlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span
                    className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                      isRtl ? 'leading-[2.1]' : ''
                    }`}
                  >
                    {t(UI.quotePage.dimensionsLabel)}
                  </span>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder={t(UI.quotePage.dimensionsPlaceholder)}
                    className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-1.5">
                <span
                  className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.quotePage.fabricTierLabel)}
                </span>
                <select
                  value={fabricTier}
                  onChange={(e) => setFabricTier(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
                >
                  {UI.quotePage.fabricTiers.map((tier) => (
                    <option key={tier.id} value={tier.id}>
                      {t(tier)}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span
                  className={`text-xs sm:text-sm font-bold text-[#1A1816] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.quotePage.notesLabel)}
                </span>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t(UI.quotePage.notesPlaceholder)}
                  className="w-full px-4 py-3 rounded-xl bg-[#FAF8F5] border border-[#1A1816]/15 focus:border-[#0F5C4E] focus:outline-none focus:ring-2 focus:ring-[#0F5C4E]/20 text-sm text-[#1A1816]"
                />
              </label>
            </div>
          </div>

          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="p-6 rounded-2xl bg-[#1A1816] text-[#FAF8F5] border-2 border-[#C5A059] shadow-xl space-y-5">
              <div className="space-y-1 border-b border-[#FAF8F5]/15 pb-4">
                <span className="text-xs font-bold text-[#C5A059]">
                  {t(BUSINESS.contactPerson)}
                </span>
                <h3
                  className={`text-lg font-extrabold text-[#FFFFFF] ${
                    isRtl ? 'leading-[2.1]' : ''
                  }`}
                >
                  {t(UI.quotePage.previewTitle)}
                </h3>
                {t(activeCategory.startingPrice) && (
                  <p className="text-xs text-[#EAD8B3] font-semibold">
                    {t(activeCategory.startingPrice)}
                  </p>
                )}
              </div>

              <pre
                className={`whitespace-pre-wrap font-sans text-xs sm:text-sm text-[#FAF8F5]/90 bg-[#2C2C2E] p-4 rounded-xl border border-[#FAF8F5]/10 ${
                  isRtl ? 'leading-[2.1]' : 'leading-relaxed'
                }`}
              >
                {summaryText}
              </pre>

              <div className="space-y-2.5">
                <a
                  href={whatsappHref}
                  onClick={saveLead}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0F5C4E] hover:bg-[#0B463B] text-[#FFFFFF] border border-[#C5A059] font-extrabold text-sm transition-colors"
                >
                  <MessageCircle className="w-5 h-5 text-[#EAD8B3] shrink-0" />
                  <span className={isRtl ? 'leading-[1.9]' : ''}>
                    {t(UI.quotePage.submitWhatsapp)}
                  </span>
                </a>
                {canSaveLead && (
                  <p className={`text-xs text-[#52525B] ${isRtl ? 'leading-[2.1]' : ''}`}>
                    {t(UI.live.quoteSavedNote)}
                  </p>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#2C2C2E] hover:bg-[#3A3A3D] text-[#EAD8B3] font-bold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-[#5EEAD4] shrink-0" />
                  ) : (
                    <Copy className="w-4 h-4 text-[#C5A059] shrink-0" />
                  )}
                  <span className={isRtl ? 'leading-[1.9]' : ''}>
                    {copied ? t(UI.quotePage.copied) : t(UI.quotePage.copySummary)}
                  </span>
                </button>

                <a
                  href={BUSINESS.phone.telHref}
                  className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#C5A059] hover:bg-[#B28E47] text-[#1A1816] font-extrabold text-xs sm:text-sm transition-colors"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span className="font-cairo">{t(BUSINESS.phone.callLabel)}</span>
                  <span dir="ltr" className="font-cairo tabular-nums">
                    {BUSINESS.phone.displayLocal}
                  </span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
