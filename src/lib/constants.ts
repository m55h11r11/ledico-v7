// LEDICO — Single source of truth for all site data

export const COMPANY = {
  name: {
    ar: "الرائدة الماسية للاستشارات الهندسية",
    en: "LEDICO",
  },
  tagline: {
    ar: "نقودكم إلى حلول ماسية",
    en: "Leading You to Diamond Solutions",
  },
  license: "5110005563",
  cr: "7016103256",
  vat: "311888218100003",
  founded: 2018,
  manager: "أحمد حسين أحمد الشايع",
} as const;

export const CONTACT = {
  phone: "+966 54 344 1110",
  phoneTel: "+966543441110",
  tollFree: "800 124 0000",
  email: "info@ledico.com.sa",
  website: "ledico.com.sa",
  whatsapp: "https://wa.me/966543441110",
} as const;

export const BRANCHES = [
  {
    name: "المقر الرئيسي — جدة",
    nameEn: "Headquarters — Jeddah",
    address: "طريق الأمير ماجد، حي الربوة، جدة 23449",
    country: "المملكة العربية السعودية",
    mapUrl: "https://maps.google.com/?q=21.5433,39.1728",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3710.5!2d39.1728!3d21.5433!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjHCsDMyJzM2LjAiTiAzOcKwMTAnMjIuMSJF!5e0!3m2!1sar!2ssa!4v1",
  },
  {
    name: "فرع الرياض",
    nameEn: "Riyadh Branch",
    address: "الرياض",
    country: "المملكة العربية السعودية",
    mapUrl: "https://maps.google.com/?q=24.7136,46.6753",
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3624.5!2d46.6753!3d24.7136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQyJzQ5LjAiTiA0NsKwNDAnMzEuMSJF!5e0!3m2!1sar!2ssa!4v1",
  },
] as const;

export const STATS = [
  { value: "15+", label: "سنوات خبرة", labelEn: "Years Experience" },
  { value: "450+", label: "مشروع منجز", labelEn: "Projects Completed" },
  { value: "7", label: "تخصصات هندسية", labelEn: "Engineering Specialties" },
  { value: "2", label: "فروع", labelEn: "Branches" },
] as const;

export const SERVICES = [
  {
    id: "baladi",
    icon: "building",
    title: "خدمات منصة بلدي",
    titleEn: "Baladi Platform Services",
    description: "إعداد المخططات وإصدار الرخص والإشراف الهندسي",
    items: [
      "إعداد المخططات المعمارية والإنشائية والكهربائية والميكانيكية",
      "إصدار رخص البناء والهدم والترميم والإضافة",
      "الإشراف الهندسي وإصدار التقارير الدورية",
      "أعمال الرفع المساحي والكروكيات وتحديد حدود الملكيات",
      "إصدار شهادات الإشغال وإتمام البناء",
    ],
  },
  {
    id: "safety",
    icon: "shield",
    title: "استشارات السلامة الهندسية",
    titleEn: "Engineering Safety Consulting",
    description: "دراسات مخاطر الحريق وتصميم أنظمة الإطفاء والإنذار",
    items: [
      "دراسات مخاطر الحريق وتقييم المخاطر وHAZOP",
      "تصميم أنظمة الإطفاء والإنذار وشبكات الحريق",
      "إعداد واعتماد مخططات NFPA لدى الدفاع المدني",
      "فحص الأنظمة والمضخات وإجراء الاختبارات الميدانية",
    ],
  },
  {
    id: "modon",
    icon: "factory",
    title: "خدمات منصة مدن",
    titleEn: "MODON Platform Services",
    description: "تصميم المصانع والمستودعات والمنشآت الصناعية",
    items: [
      "تصميم المصانع والمستودعات والمنشآت الصناعية",
      "تخطيط المواقع ومسارات الشاحنات ومناطق التخزين",
      "دراسات السلامة الصناعية وأنظمة الحريق",
      "الإشراف على مشاريع المصانع والبنية التحتية",
      "دراسات الأثر البيئي وإدارة الانبعاثات",
    ],
  },
  {
    id: "royal",
    icon: "crown",
    title: "خدمات الهيئة الملكية",
    titleEn: "Royal Commission Services",
    description: "تصميم المنشآت الصناعية وفق اشتراطات الجبيل وينبع",
    items: [
      "تصميم المنشآت الصناعية والإدارية وفق الاشتراطات المعتمدة",
      "تصميم الطرق وشبكات المياه والصرف والكهرباء",
      "دراسات HSE ومراجعة متطلبات NFPA",
      "إدارة المشاريع وإدارة العقود",
      "الدراسات البيئية وتقييم التلوث",
    ],
  },
  {
    id: "hcis",
    icon: "lock",
    title: "خدمات الأمن الصناعي",
    titleEn: "Industrial Security (HCIS)",
    description: "الدراسات الأمنية وتصميم أنظمة المراقبة والتحكم",
    items: [
      "الدراسات الأمنية وتحليل المخاطر والثغرات",
      "تصميم أنظمة المراقبة والتحكم بالدخول",
      "إعداد واعتماد متطلبات ومخططات الأمن الصناعي",
      "فحص الأنظمة الأمنية وإعداد التقارير الفنية",
    ],
  },
  {
    id: "infrastructure",
    icon: "road",
    title: "خدمات البنية التحتية",
    titleEn: "Infrastructure Services",
    description: "تصميم الطرق وشبكات المياه والكهرباء",
    items: [
      "تصميم الطرق والدراسات المرورية وتصريف السيول",
      "تصميم شبكات المياه ومحطات الضخ والمعالجة",
      "تصميم شبكات الكهرباء (جهد متوسط ومنخفض)",
      "الأعمال المدنية (الحفر، الردم، الخرسانة، الجدران الساندة)",
    ],
  },
  {
    id: "geo",
    icon: "mountain",
    title: "الخدمات الجيولوجية والجيوتكنيكية",
    titleEn: "Geological & Geotechnical Services",
    description: "الجسات واختبارات التربة وتصميم الأساسات",
    items: [
      "الجسات واختبارات التربة وإعداد تقارير التربة",
      "تقييم المخاطر الجيولوجية والانزلاقات والزلازل",
      "تصميم الأساسات (قواعد – لبشة – خوازيق)",
      "المسح الجيوفيزيائي وتحديد المياه الجوفية",
    ],
  },
] as const;

export const CLIENTS = [
  "نيوم",
  "Red Sea Global",
  "القدية",
  "بوابة الدرعية",
  "شركة الدرعية",
  "وزارة السياحة",
  "وزارة الرياضة",
  "البريد السعودي",
  "مسك",
  "MBC Studios",
  "أمانة",
  "أنعام القابضة",
  "Alinma Bank",
  "جامعة دار الحكمة",
  "جامعة جدة",
  "Cenomi",
  "noon",
  "LeeJam",
  "بودل",
  "NAFFCO",
  "HASCO",
  "Empire",
] as const;

export const ACCREDITATIONS = [
  "الهيئة السعودية للمهندسين",
  "الدفاع المدني",
  "هيئة مدن الصناعية",
  "الهيئة الملكية",
  "الهيئة العليا للأمن الصناعي",
  "وزارة الصحة",
  "أمانة محافظة جدة",
  "المساحة الجيولوجية",
  "الغرفة التجارية",
  "بوابة الدرعية",
  "صندوق الاستثمار",
  "وزارة الإسكان",
] as const;

export const PROJECTS = [
  {
    id: "villa-exterior",
    title: "فيلا سكنية حديثة",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/villa-exterior.png",
  },
  {
    id: "villa-aerial",
    title: "فيلا مع حديقة سطحية",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/villa-aerial.png",
  },
  {
    id: "interior-modern",
    title: "تصميم داخلي عصري",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/interior-modern-01.jpg",
  },
  {
    id: "interior-classic",
    title: "مجلس كلاسيكي",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/interior-classic.jpg",
  },
  {
    id: "restaurant",
    title: "مطعم مصبوب الثمرات",
    category: "تجاري",
    categoryEn: "Commercial",
    image: "/projects/restaurant-01.png",
  },
  {
    id: "apartment-building",
    title: "مبنى سكني متعدد الطوابق",
    category: "تجاري",
    categoryEn: "Commercial",
    image: "/projects/apartment-building.jpg",
  },
  {
    id: "reception",
    title: "لوبي استقبال فاخر",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/reception-01.jpg",
  },
  {
    id: "apartment-interior",
    title: "شقق سكنية فاخرة",
    category: "سكني",
    categoryEn: "Residential",
    image: "/projects/apartment-01.jpg",
  },
] as const;

export const NAV_LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/services", label: "خدماتنا" },
  { href: "/projects", label: "مشاريعنا" },
  { href: "/about", label: "من نحن" },
  { href: "/contact", label: "تواصل معنا" },
] as const;

export const WA_LINK = CONTACT.whatsapp;
