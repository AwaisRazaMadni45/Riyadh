// Sample reviews. Replace with real customer reviews before launch.
export const REVIEWS = [
  {
    id: 'rev-1',
    clientName: {
      ar: 'أبو فهد القحطاني',
      en: 'Abu Fahad Al-Qahtani',
    },
    district: {
      ar: 'حي المرسلات، الرياض',
      en: 'Al-Mursalat, Riyadh',
    },
    service: {
      ar: 'مجلس عربي فاخر وستائر بلاك أوت',
      en: 'Royal Arabic Majlis & Blackout Curtains',
    },
    comment: {
      ar: 'ما شاء الله شغل متقن جداً، المعلم عدنان حضر بنفسه بعينات الأقمشة وأخذ المقاسات بدقة. تفصيل المجلس والستائر طلع أفخم مما توقعت وبموعد التسليم تماماً.',
      en: 'Master Adnan personally visited with fabric catalogs and measured every corner accurately. The majlis stitching, dense foam comfort, and blackout curtain finish exceeded expectations right on schedule.',
    },
    rating: 5,
  },
  {
    id: 'rev-2',
    clientName: {
      ar: 'محمد العتيبي',
      en: 'Mohammed Al-Otaibi',
    },
    district: {
      ar: 'حي النرجس، الرياض',
      en: 'Al-Narjis, Riyadh',
    },
    service: {
      ar: 'كنب زاوية مودرن وستائر شيفون',
      en: 'Modern L-Shape Sofa & Sheer Curtains',
    },
    comment: {
      ar: 'فصلت عندهم كنب زاوية مودرن مع ستائر شيفون للفيلا الجديدة، دقة في المقاسات وجودة ممتازة في الإسفنج والقماش، أنصح بالتعامل معهم بقوة.',
      en: 'Ordered a bespoke L-shape sofa and embroidered chiffon curtains for our new villa. Flawless dimensions, supportive cushioning, and remarkably clean installation.',
    },
    rating: 5,
  },
  {
    id: 'rev-3',
    clientName: {
      ar: 'عبد الرحمن الشهري',
      en: 'Abdulrahman Al-Shehri',
    },
    district: {
      ar: 'حي الياسمين، الرياض',
      en: 'Al-Yasmin, Riyadh',
    },
    service: {
      ar: 'تنجيد وتجديد الكنب',
      en: 'Sofa Upholstery & Restoration',
    },
    comment: {
      ar: 'جددوا لنا طقم الكنب القديم بالكامل مع تغيير الإسفنج، رجع كأنه جديد من المعرض تماماً مع خدمة نقل مرتبة وسريعة.',
      en: 'Our old 7-seater looks brand new out of a showroom. They picked it up from home and returned it in five days with crisp velvet re-upholstery and fresh foam.',
    },
    rating: 5,
  },
  {
    id: 'rev-4',
    clientName: {
      ar: 'خالد الدوسري',
      en: 'Khalid Al-Dosari',
    },
    district: {
      ar: 'حي الملقا، الرياض',
      en: 'Al-Malqa, Riyadh',
    },
    service: {
      ar: 'ستائر رول وأوتوماتيكية',
      en: 'Roller & Automatic Blinds',
    },
    comment: {
      ar: 'ركبت ستائر رول كهربائية بالريموت للمكتب والصالة، العزل الحراري ممتاز والمحرك هادئ جداً، تعامل راقٍ وسعر مناسب.',
      en: 'Installed motorized remote roller blinds for my home office and lounge. Heat insulation is noticeably better and the motors run silently.',
    },
    rating: 5,
  },
  {
    id: 'rev-5',
    clientName: {
      ar: 'سعود الحربي',
      en: 'Saud Al-Harbi',
    },
    district: {
      ar: 'حي حطين، الرياض',
      en: 'Al-Hittin, Riyadh',
    },
    service: {
      ar: 'مجلس إسلامي وبديل رخام',
      en: 'Islamic Majlis & Marble Alternative',
    },
    comment: {
      ar: 'نفذوا لنا مجلساً إسلامياً مع بديل الرخام والمرايا في الديوانية، تناسق رائع في الألوان والتسليم كان في الوقت المتفق عليه.',
      en: 'They built our traditional Islamic majlis and matched the marble-alternative wall panels cleanly. Delivered on time and praised by every guest.',
    },
    rating: 5,
  },
  {
    id: 'rev-6',
    clientName: {
      ar: 'طارق المنصور',
      en: 'Tariq Al-Mansour',
    },
    district: {
      ar: 'حي العليا، الرياض',
      en: 'Al-Olaya, Riyadh',
    },
    service: {
      ar: 'ستائر ويفي وبلاك أوت',
      en: 'Wave & Blackout Curtains',
    },
    comment: {
      ar: 'فصلت ستائر ويفي مخمل وبلاك أوت لجميع غرف الشقة، جودة القماش ممتازة والتركيب نظيف وسريع مع أسعار واضحة ومناسبة.',
      en: 'Custom wave velvet blackout drapes fitted across every bedroom and lounge. Rich fabric weight, tidy installation, and transparent pricing.',
    },
    rating: 4,
  },
];

export function getAverageReviewRating() {
  if (REVIEWS.length === 0) return 5;
  const total = REVIEWS.reduce((sum, item) => sum + item.rating, 0);
  return Math.round((total / REVIEWS.length) * 10) / 10;
}
