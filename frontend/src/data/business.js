import { CATEGORIES } from './catalog';
const MAPS_ADDRESS_QUERY = '2833 King Abdullah Rd, Riyadh 12444, Saudi Arabia';

export const BUSINESS = {
  brandName: {
    ar: 'تفصيل ستائر ومجالس الرياض | التنجيد والمفروشات',
    en: 'Tafseel Curtains & Majlis Riyadh | Upholstery & Furnishings',
  },

  brandShort: {
    ar: 'ستائر ومجالس الرياض',
    en: 'Riyadh Curtains & Majlis',
  },

  brandTagline: {
    ar: 'التنجيد والمفروشات',
    en: 'Upholstery & Furnishings',
  },

  contactPerson: {
    ar: 'ستائر ومجالس الرياض',
    en: 'Riyadh Curtains & Majlis',
  },

  phone: {
    raw: '+966540010927',
    whatsappNumber: '966540010927',
    telHref: 'tel:+966540010927',
    displayIntl: '+966 54 001 0927',
    displayLocal: '0540010927',
    callLabel: {
      ar: 'اتصل الآن',
      en: 'Call Now',
    },
  },

  address: {
    intlFull: 'Al-Mursalat, 2833 King Abdullah Rd, Riyadh 12444, SA',
    mapsQuery: MAPS_ADDRESS_QUERY,
    arabicShort: 'الرياض - حي المرسلات - طريق الملك عبد الله',
    localized: {
      ar: 'الرياض - حي المرسلات - طريق الملك عبد الله',
      en: 'Al-Mursalat, 2833 King Abdullah Rd, Riyadh 12444, SA',
    },
    fullLocalized: {
      ar: '2833 طريق الملك عبد الله، حي المرسلات، الرياض 12444، المملكة العربية السعودية',
      en: 'Al-Mursalat, 2833 King Abdullah Rd, Riyadh 12444, SA',
    },
    street: '2833 King Abdullah Rd',
    district: 'Al-Mursalat',
    city: 'Riyadh',
    postalCode: '12444',
    countryCode: 'SA',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      MAPS_ADDRESS_QUERY
    )}`,
    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
      MAPS_ADDRESS_QUERY
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
  },

  hours: {
    ar: 'السبت إلى الخميس: 9:00 صباحاً – 11:00 مساءً | الجمعة: 4:00 عصراً – 11:00 مساءً',
    en: 'Sat – Thu: 9:00 AM – 11:00 PM | Fri: 4:00 PM – 11:00 PM',
  },

  cityServiceArea: {
    ar: 'خدمة القياس المنزلي المجاني وعينات الأقمشة في جميع أحياء الرياض',
    en: 'Free home measurement & fabric sample visits across all Riyadh districts',
  },

  // Sample figures. Replace with the shop's real numbers before launch.
  stats: [
    {
      id: 'years-experience',
      value: 14,
      suffix: '+',
      label: {
        ar: 'سنة خبرة في التفصيل',
        en: 'Years of Experience',
      },
    },
    {
      id: 'completed-projects',
      value: 1450,
      suffix: '+',
      label: {
        ar: 'مشروعاً منفذاً بنجاح',
        en: 'Completed Projects',
      },
    },
    {
      id: 'happy-clients',
      value: 980,
      suffix: '+',
      label: {
        ar: 'عميل سعيد وراضٍ',
        en: 'Happy Clients',
      },
    },
    {
      id: 'cities-served',
      value: 6,
      suffix: '+',
      label: {
        ar: 'مدن وجميع أحياء الرياض',
        en: 'Cities & Areas Served',
      },
    },
  ],

  extraServices: [
    {
      id: 'classic-sofa',
      arabicExact: 'كنب كلاسيكي',
      title: {
        ar: 'كنب كلاسيكي',
        en: 'Classic Luxury Sofas',
      },
      description: {
        ar: 'تفصيل كنب كلاسيكي فاخر بهياكل خشبية متينة وأقمشة مخملية وجاكار راقية تناسب القصور والفلل.',
        en: 'Hand-finished classic wood-frame sofas tailored with sumptuous velvets and woven jacquards.',
      },
    },
    {
      id: 'marble-alternative',
      arabicExact: 'بديل رخام',
      title: {
        ar: 'بديل رخام',
        en: 'Marble Alternative Panels',
      },
      description: {
        ar: 'توريد وتركيب ألواح بديل الرخام الفاخرة للجدران والمداخل بلمسة عصرية متناسقة مع ديكور المجلس.',
        en: 'Seamless installation of luxury marble-alternative wall panels matched to your curtains and majlis.',
      },
    },
    {
      id: 'american-majlis',
      arabicExact: 'مجلس امريكي',
      title: {
        ar: 'مجلس امريكي',
        en: 'American Majlis Seating',
      },
      description: {
        ar: 'تفصيل مجالس أمريكية مريحة وعصرية بوسائد عميقة وإسفنج فائق المرونة لغرف المعيشة العائلية.',
        en: 'Deep-seated, plush American-style majlis ensembles designed for effortless family comfort.',
      },
    },
    {
      id: 'sofa-tanjeed',
      arabicExact: 'كنب تنجيد',
      title: {
        ar: 'كنب تنجيد',
        en: 'Full Sofa Re-Upholstery',
      },
      description: {
        ar: 'إعادة تنجيد الكنب بأجود الأقمشة التركية والأوروبية مع استبدال الإسفنج وتقوية الهيكل الخشبي.',
        en: 'Complete structural restoration, high-density foam replacement, and designer re-upholstery.',
      },
    },
    {
      id: 'mirror-installation',
      arabicExact: 'مراية تركيب جديد',
      title: {
        ar: 'مراية تركيب جديد',
        en: 'Custom Mirror Installation',
      },
      description: {
        ar: 'تفصيل وتركيب مرايا ديكورية فاخرة بالقص الليزري والإطارات الذهبية لإضفاء اتساع وفخامة للمكان.',
        en: 'Bespoke decorative wall mirrors with beveled edges and brushed brass trims fitted cleanly on site.',
      },
    },
    {
      id: 'islamic-majlis',
      arabicExact: 'مجلس اسلامي',
      title: {
        ar: 'مجلس اسلامي',
        en: 'Traditional Islamic Majlis',
      },
      description: {
        ar: 'تصميم وتفصيل مجالس إسلامية أصيلة بزخارف تراثية وأقمشة فاخرة تعكس كرم الضيافة العربية.',
        en: 'Authentic heritage Islamic majlis featuring embroidered geometric motifs and artisan woodwork.',
      },
    },
  ],
};

const DEFAULT_WHATSAPP_MESSAGES = {
  ar: 'السلام عليكم، أرغب بالاستفسار عن تفصيل الستائر أو الكنب أو المجالس العربية وحجز موعد للقياس المنزلي المجاني في الرياض.',
  en: 'Hello, I would like to inquire about custom curtains, sofas, or Arabic majlis tailoring and book a free home measurement in Riyadh.',
};

export function getWhatsAppUrl(lang, customMessage) {
  const message = customMessage?.trim() || DEFAULT_WHATSAPP_MESSAGES[lang];
  return `https://wa.me/${BUSINESS.phone.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

BUSINESS.social = {};

function toE164(value) {
  const digits = String(value || '').replace(/[^\d+]/g, '');
  if (digits.startsWith('+')) return digits;
  if (digits.startsWith('966')) return `+${digits}`;
  if (digits.startsWith('0')) return `+966${digits.slice(1)}`;
  return `+${digits}`;
}

function formatIntl(e164) {
  const national = e164.replace(/^\+966/, '');
  if (e164.startsWith('+966') && national.length === 9) {
    return `+966 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5)}`;
  }
  return e164;
}

export function settingsSignature() {
  return JSON.stringify([
    BUSINESS.phone,
    BUSINESS.address.localized,
    BUSINESS.address.mapsUrl,
    BUSINESS.hours,
    BUSINESS.stats,
    BUSINESS.social,
    CATEGORIES.map((c) => c.startingPrice),
  ]);
}

// Live mode: never show the sample numbers and prices while the real ones load.
export function clearSampleDefaults() {
  BUSINESS.stats = [];
  CATEGORIES.forEach((category) => {
    category.startingPrice = { ar: '', en: '' };
  });
}

// Replaces the built-in shop details with the ones saved in the admin panel.
export function applySettings(settings) {
  if (!settings) return settingsSignature();

  const e164 = toE164(settings.phone);
  BUSINESS.phone = {
    ...BUSINESS.phone,
    raw: e164,
    telHref: `tel:${e164}`,
    displayIntl: formatIntl(e164),
    displayLocal: e164.startsWith('+966') ? `0${e164.slice(4)}` : e164,
    whatsappNumber: String(settings.whatsapp || e164).replace(/\D/g, ''),
  };

  const address = {
    ar: settings.address?.ar || BUSINESS.address.localized.ar,
    en: settings.address?.en || BUSINESS.address.localized.en,
  };
  BUSINESS.address = {
    ...BUSINESS.address,
    localized: address,
    fullLocalized: address,
    arabicShort: address.ar,
    intlFull: address.en,
    mapsQuery: address.en,
    mapsUrl:
      settings.mapsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.en)}`,
    mapsEmbedUrl: `https://maps.google.com/maps?q=${encodeURIComponent(
      address.en
    )}&t=&z=15&ie=UTF8&iwloc=&output=embed`,
  };

  if (settings.hours?.ar || settings.hours?.en) {
    BUSINESS.hours = {
      ar: settings.hours.ar || settings.hours.en,
      en: settings.hours.en || settings.hours.ar,
    };
  }

  BUSINESS.social = Object.fromEntries(
    Object.entries(settings.social || {}).filter(([, url]) => Boolean(url))
  );

  BUSINESS.stats = (settings.stats || []).map((stat, index) => ({
    id: `stat-${index}`,
    value: stat.value,
    suffix: '',
    label: { ar: stat.label?.ar || '', en: stat.label?.en || '' },
  }));

  CATEGORIES.forEach((category) => {
    const entry = (settings.categoryPrices || []).find((item) => item.categoryId === category.id);
    const ar = entry?.text?.ar || entry?.text?.en || '';
    const en = entry?.text?.en || entry?.text?.ar || '';
    category.startingPrice = { ar, en };
  });

  return settingsSignature();
}
