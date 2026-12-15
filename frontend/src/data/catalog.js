

export const CATEGORIES = [
  {
    id: 'blackout-velvet',
    title: {
      ar: 'ستائر بلاك أوت ومخمل',
      en: 'Wave, Blackout & Velvet Curtains',
    },
    description: {
      ar: 'ستائر فاخرة عازلة للضوء والحرارة بتصاميم عصرية وخياطة متقنة تضفي فخامة على منزلك.',
      en: 'Tailored wave-pleat blackout and heavy velvet curtains keeping rooms cool and serene with refined stitching.',
    },
    imageKey: 'cat-blackout-velvet',
    startingPrice: {
      ar: 'تقديري: يبدأ من 165 ريال / متر',
      en: 'Est. from 165 SAR / meter',
    },
  },
  {
    id: 'sheer-chiffon',
    title: {
      ar: 'ستائر شيفون ودانتيل',
      en: 'Sheer & Chiffon Curtains',
    },
    description: {
      ar: 'لمسة ناعمة تسمح بمرور الضوء الطبيعي بأناقة، مثالية لغرف المعيشة وغرف النوم.',
      en: 'A graceful blend of natural daylight and softness, ideal for refined drawing rooms and serene bedrooms.',
    },
    imageKey: 'cat-sheer-chiffon',
    startingPrice: {
      ar: 'تقديري: يبدأ من 110 ريال / متر',
      en: 'Est. from 110 SAR / meter',
    },
  },
  {
    id: 'roller-automatic',
    title: {
      ar: 'ستائر رول وأوتوماتيكية',
      en: 'Roller & Automatic Blinds',
    },
    description: {
      ar: 'ستائر ذكية وعصرية تعمل بالريموت كنترول، مناسبة للمنازل الحديثة والمكاتب بجودة عالية.',
      en: 'Smart remote-controlled roller blinds for modern villas and executive offices with lasting smooth motion.',
    },
    imageKey: 'cat-roller-automatic',
    startingPrice: {
      ar: 'تقديري: يبدأ من 140 ريال / م²',
      en: 'Est. from 140 SAR / m²',
    },
  },
  {
    id: 'arabic-majlis',
    title: {
      ar: 'مجالس عربية فاخرة',
      en: 'Royal Arabic Majlis Sets',
    },
    description: {
      ar: 'تفصيل مجالس عربية أصيلة بأجود أنواع الإسفنج والأقمشة الفاخرة حسب مقاسات مساحتك.',
      en: 'Authentic royal Arabic majlis custom-built to your room dimensions with high-density foam and embroidered jacquards.',
    },
    imageKey: 'cat-arabic-majlis',
    startingPrice: {
      ar: 'تقديري: يبدأ من 650 ريال / متر',
      en: 'Est. from 650 SAR / meter',
    },
  },
  {
    id: 'modern-lshape',
    title: {
      ar: 'كنب مودرن وزاوية (L-Shape)',
      en: 'Modern L-Shape & American Sofas',
    },
    description: {
      ar: 'أرائك فاخرة تجمع بين الراحة والمتانة، مصممة خصيصاً لتناسب ديكور ومساحة منزلك.',
      en: 'Plush architectural L-shape and American sofas tailored precisely to your floor plan and color story.',
    },
    imageKey: 'cat-modern-lshape',
    startingPrice: {
      ar: 'تقديري: يبدأ من 4,200 ريال / طقم',
      en: 'Est. from 4,200 SAR / set',
    },
  },
  {
    id: 'sofa-upholstery',
    title: {
      ar: 'تنجيد وتجديد الكنب',
      en: 'Sofa Upholstery & Restoration',
    },
    description: {
      ar: 'نجدد كنبك القديم بأرقى الأقمشة والإسفنج عالي الكثافة ليعود كالجديد تماماً.',
      en: 'Transform existing sofas with fresh designer fabrics and dense foam, complete with home pickup and delivery.',
    },
    imageKey: 'cat-sofa-upholstery',
    startingPrice: {
      ar: 'تقديري: يبدأ من 1,450 ريال (حسب المعاينة)',
      en: 'Est. from 1,450 SAR (after inspection)',
    },
  },
];

export const PRODUCTS = [
  {
    id: 'bv-emerald-royal',
    categoryId: 'blackout-velvet',
    title: {
      ar: 'ستائر ويفي مخمل وبلاك أوت ملكي',
      en: 'Royal Emerald Wave Velvet Blackout Drapes',
    },
    description: {
      ar: 'ستائر مخمل ثقيلة عازلة تماماً للضوء وحرارة الصيف بنسبة 100% مع لمسات ذهبية وطيات ويفي أنيقة.',
      en: '100% thermal and light-blocking heavy velvet drapes with champagne gold border accents and tailored wave pleats.',
    },
    fabric: {
      ar: 'مخمل تركي ثقيل + بطانة بلاك أوت ثلاثية الطبقات',
      en: 'Turkish Heavy Velvet + Triple-Weave Blackout Lining',
    },
    priceText: {
      ar: '185 ريال / متر (شامل التفصيل والتركيب)',
      en: '185 SAR / meter (tailoring & fitting incl.)',
    },
    leadTime: {
      ar: 'التنفيذ: 3 إلى 5 أيام',
      en: 'Lead time: 3–5 days',
    },
    imageKey: 'prod-bv-1',
    featured: true,
  },
  {
    id: 'bv-champagne-palace',
    categoryId: 'blackout-velvet',
    title: {
      ar: 'ستائر ويفي فلل مزدوجة شامبين ذهبي',
      en: 'Champagne Gold Double-Layer Wave Curtains',
    },
    description: {
      ar: 'ستائر مزدوجة للصالات والأسقف العالية بمسارات ألمنيوم صامتة ومرابط فاخرة متناسقة.',
      en: 'Floor-to-ceiling layered wave curtains fitted on silent anodized tracks with braided tiebacks.',
    },
    fabric: {
      ar: 'مخمل إيطالي مطفي + عازل حراري كامل',
      en: 'Italian Matte Velvet + Full Thermal Blackout',
    },
    priceText: {
      ar: '210 ريال / متر (حسب المقاس)',
      en: '210 SAR / meter (custom sized)',
    },
    leadTime: {
      ar: 'التنفيذ: 4 إلى 6 أيام',
      en: 'Lead time: 4–6 days',
    },
    imageKey: 'prod-bv-2',
  },

  {
    id: 'sc-ivory-embroidered',
    categoryId: 'sheer-chiffon',
    title: {
      ar: 'ستائر شيفون ودانتيل عاجي مطرز',
      en: 'Ivory Embroidered Chiffon & Lace Sheers',
    },
    description: {
      ar: 'شيفون ناعم بتطريز راقٍ يمنح الصالة إضاءة طبيعية هادئة مع خصوصية نهارية مريحة.',
      en: 'Delicately embroidered ivory chiffon sheers that diffuse Saudi daylight while preserving daytime privacy.',
    },
    fabric: {
      ar: 'شيفون حريري تركي + دانتيل مطرز بدقة عالية',
      en: 'Turkish Silk-Touch Chiffon + Fine Embroidered Lace',
    },
    priceText: {
      ar: 'يبدأ من 120 ريال / متر',
      en: 'From 120 SAR / meter',
    },
    leadTime: {
      ar: 'التنفيذ: 2 إلى 4 أيام',
      en: 'Lead time: 2–4 days',
    },
    imageKey: 'prod-sc-1',
    featured: true,
  },
  {
    id: 'sc-linen-voile',
    categoryId: 'sheer-chiffon',
    title: {
      ar: 'ستائر فوال كتان عصري للإضاءة الطبيعية',
      en: 'Modern Linen Voile Daylight Sheers',
    },
    description: {
      ar: 'قماش فوال بلمسة الكتان الطبيعي يضفي هدوءاً واتساعاً على غرف النوم والمعيشة الحديثة.',
      en: 'Airy linen-textured voile curtains tailored with weighted hems for crisp architectural vertical drape.',
    },
    fabric: {
      ar: 'فوال بمزيج الكتان الطبيعي مقاوم للتجعد',
      en: 'Natural Linen-Blend Crease-Resistant Voile',
    },
    priceText: {
      ar: 'يبدأ من 115 ريال / متر',
      en: 'From 115 SAR / meter',
    },
    leadTime: {
      ar: 'التنفيذ: 2 إلى 3 أيام',
      en: 'Lead time: 2–3 days',
    },
    imageKey: 'prod-sc-2',
  },

  {
    id: 'ra-smart-somfy',
    categoryId: 'roller-automatic',
    title: {
      ar: 'ستائر رول كهربائية ذكية بالريموت كنترول',
      en: 'Smart Remote-Control Motorized Roller Blinds',
    },
    description: {
      ar: 'محرك صامت عالي الجودة مع ريموت متعدد القنوات، مثالية للنوافذ البانورامية والفلل الذكية.',
      en: 'Whisper-quiet motorized roller blinds with multi-channel remote, crafted for tall panoramic glass.',
    },
    fabric: {
      ar: 'قماش صن سكرين عازل للحرارة أو بلاك أوت كامل',
      en: 'Thermal Sunscreen Weave or Full Blackout Fabric',
    },
    priceText: {
      ar: '260 ريال / م² (خيارات المحرك حسب الطلب)',
      en: '260 SAR / m² (motor package options)',
    },
    leadTime: {
      ar: 'التنفيذ: 3 إلى 5 أيام',
      en: 'Lead time: 3–5 days',
    },
    imageKey: 'prod-ra-1',
    featured: true,
  },
  {
    id: 'ra-office-zebra',
    categoryId: 'roller-automatic',
    title: {
      ar: 'ستائر زيبرا ودبل رول للمكاتب والمنازل',
      en: 'Executive Zebra & Dual Roller Blinds',
    },
    description: {
      ar: 'تحكم مرن بين الإضاءة والخصوصية بتصميم شرائح مزدوجة عالية المتانة وسهلة التنظيف.',
      en: 'Precision light-and-privacy control with dual-layer woven stripes for offices, studies, and modern lounges.',
    },
    fabric: {
      ar: 'نسيج كوري فاخر مقاوم للغبار وأشعة الشمس',
      en: 'Korean Dust-Resistant UV-Shielded Zebra Weave',
    },
    priceText: {
      ar: '145 ريال / م² (شامل التركيب)',
      en: '145 SAR / m² (installation included)',
    },
    leadTime: {
      ar: 'التنفيذ: 2 إلى 4 أيام',
      en: 'Lead time: 2–4 days',
    },
    imageKey: 'prod-ra-2',
  },

  {
    id: 'am-riyadh-royal',
    categoryId: 'arabic-majlis',
    title: {
      ar: 'مجلس عربي ملكي زمردي وذهبي (تفصيل خاص)',
      en: 'Riyadh Royal Emerald & Gold Arabic Majlis',
    },
    description: {
      ar: 'مجلس ضيافة فاخر بإسفنج ضغط عالي 60/80، وتكايات مطرزة يدوياً مع خياطة دقيقة وتنسيق كامل للستائر.',
      en: 'Grand hospitality majlis crafted with high-density foam, tailored bolster armrests, and ornate embroidered cushions.',
    },
    fabric: {
      ar: 'جاكار ملكي مطرز + مخمل تركي فاخر مقاوم للبقع',
      en: 'Royal Embroidered Jacquard + Stain-Resistant Turkish Velvet',
    },
    priceText: {
      ar: '750 ريال / متر (شامل المساند والوسائد)',
      en: '750 SAR / meter (bolsters & cushions incl.)',
    },
    leadTime: {
      ar: 'التنفيذ: 7 إلى 10 أيام',
      en: 'Lead time: 7–10 days',
    },
    imageKey: 'prod-am-1',
    featured: true,
  },
  {
    id: 'am-islamic-heritage',
    categoryId: 'arabic-majlis',
    title: {
      ar: 'مجلس إسلامي وتراثي بزخارف خشبية فاخرة',
      en: 'Heritage Islamic Majlis with Woodwork Trim',
    },
    description: {
      ar: 'تفصيل مجلس إسلامي بهيكل خشب سويدي متين وإسفنج مريح مع أقمشة تراثية فاخرة حسب مقاس الغرفة.',
      en: 'Custom-built Islamic majlis pairing kiln-dried timber bases with heritage woven textiles and tailored backrests.',
    },
    fabric: {
      ar: 'قماش جاكار تراثي فاخر + إسفنج عالي الكثافة بضمان',
      en: 'Heritage Woven Jacquard + Warrantied High-Density Foam',
    },
    priceText: {
      ar: 'يبدأ من 680 ريال / متر',
      en: 'From 680 SAR / meter',
    },
    leadTime: {
      ar: 'التنفيذ: 7 إلى 12 يوماً',
      en: 'Lead time: 7–12 days',
    },
    imageKey: 'prod-am-2',
  },

  {
    id: 'ml-ivory-brass',
    categoryId: 'modern-lshape',
    title: {
      ar: 'كنب زاوية مودرن عاجي بقاعدة ذهبية فاخرة',
      en: 'Ivory Channeled L-Shape Sofa with Brass Plinth',
    },
    description: {
      ar: 'كنب زاوية بتصميم معماري عصري وخطوط مبطنة أنيقة مع قاعدة استيل ذهبي ووسائد زمردية فخمة.',
      en: 'Architectural channel-tufted L-shape sectional resting on a brushed brass plinth with emerald velvet accents.',
    },
    fabric: {
      ar: 'مخمل بوكليه مقاوم للبقع + هيكل خشب سويدي مقوى',
      en: 'Stain-Shielded Bouclé Velvet + Solid Swedish Timber Frame',
    },
    priceText: {
      ar: '5,400 ريال / طقم (حسب المقاس)',
      en: '5,400 SAR / custom set (by dimensions)',
    },
    leadTime: {
      ar: 'التنفيذ: 7 إلى 10 أيام',
      en: 'Lead time: 7–10 days',
    },
    imageKey: 'prod-ml-1',
    featured: true,
  },
  {
    id: 'ml-american-curved',
    categoryId: 'modern-lshape',
    title: {
      ar: 'كنب مودرن أمريكي مريح للصالات العائلية',
      en: 'Modern American Lounge & Corner Sofa Suite',
    },
    description: {
      ar: 'تصميم يجمع بين العمق المريح والمتانة العالية للجلوس اليومي، متوفر بأكثر من 120 لوناً وخامة.',
      en: 'Deep-cushioned modern lounge seating built for everyday family durability, available in 120+ fabric shades.',
    },
    fabric: {
      ar: 'قماش كتان أوروبي ناعم + إسفنج عالي المرونة',
      en: 'European Soft Linen + High-Resilience Multi-Layer Foam',
    },
    priceText: {
      ar: 'يبدأ من 4,500 ريال / طقم',
      en: 'From 4,500 SAR / set',
    },
    leadTime: {
      ar: 'التنفيذ: 6 إلى 9 أيام',
      en: 'Lead time: 6–9 days',
    },
    imageKey: 'prod-ml-2',
  },

  {
    id: 'su-tufted-revival',
    categoryId: 'sofa-upholstery',
    title: {
      ar: 'تنجيد كنب كامل مع كابتونيه وتجديد الإسفنج',
      en: 'Complete Royal Sofa Re-Upholstery & Tufting',
    },
    description: {
      ar: 'تجديد شامل للكنب الكلاسيك والمودرن يشمل تقوية الخشب، استبدال الإسفنج بالكامل، وتنجيد بقماش فاخر جديد.',
      en: 'Full frame reinforcement, brand-new high-density foam core, and hand-tufted velvet or jacquard upholstery.',
    },
    fabric: {
      ar: 'كتالوج متنوع من المخمل التركي والكتان والجاكار',
      en: 'Curated Catalog of Turkish Velvet, Linen & Jacquard',
    },
    priceText: {
      ar: 'يبدأ من 1,650 ريال (شامل النقل من وإلى المنزل)',
      en: 'From 1,650 SAR (home pickup & return incl.)',
    },
    leadTime: {
      ar: 'التنفيذ: 4 إلى 6 أيام',
      en: 'Lead time: 4–6 days',
    },
    imageKey: 'prod-su-1',
    featured: true,
  },
  {
    id: 'su-majlis-refresh',
    categoryId: 'sofa-upholstery',
    title: {
      ar: 'تجديد أقمشة وإسفنج المجالس العربية والكنب',
      en: 'Arabic Majlis & Cushion Upholstery Refresh',
    },
    description: {
      ar: 'تغيير كامل لتلبيس المجلس والمساند مع تحسين مستوى الراحة باستخدام إسفنج مضغوط عالي الجودة.',
      en: 'Complete fabric renewal and dense cushion refilling for Arabic majlis rooms with fast turnaround in Riyadh.',
    },
    fabric: {
      ar: 'أقمشة جاكار ومخمل سهلة التنظيف ومقاومة للاستخدام اليومي',
      en: 'Easy-Clean Jacquard & Daily-Wear Luxury Velvet',
    },
    priceText: {
      ar: 'يبدأ من 240 ريال / متر',
      en: 'From 240 SAR / meter',
    },
    leadTime: {
      ar: 'التنفيذ: 3 إلى 5 أيام',
      en: 'Lead time: 3–5 days',
    },
    imageKey: 'prod-su-2',
  },
];
