import type { InvoiceMatch, SpendLine, Supplier, Tender } from './types'

export const company = {
  name: 'Skills للمقاولات',
  product: 'مجـان AI',
  grade: 2,
  gradeLabel: 'الدرجة الثانية — إنشاءات عامة',
  manager: 'مدير الشركة',
  whatsapp: (import.meta.env.VITE_WHATSAPP_PHONE ?? '96891234567').replace(/\D/g, ''),
  icvTarget: 40,
}

export const platforms = [
  'إسناد — etendering.tenderboard.gov.om',
  'هيئة المشاريع والمناقصات والمحتوى المحلي',
  'وزارة النقل والاتصالات وتقنية المعلومات',
  'جامعة التقنية والعلوم التطبيقية',
]

const esnad = 'إسناد — etendering.tenderboard.gov.om'

export const tenders: Tender[] = [
  {
    id: '2026-1620',
    title: 'بناء غرفة الاجتماعات — وزارة الصحة',
    authority: 'وزارة الصحة',
    platform: esnad,
    city: 'مسقط',
    category: 'مقاولات عمرانية وصيانة',
    gradeMin: 2,
    gradeMax: 3,
    valueOmr: 185_000,
    deadline: '2026-05-18',
    durationMonths: 6,
    bondPercent: 1,
    status: 'fit',
    icvRequired: 30,
    requiredMaterials: [
      { name: 'حديد تسليح', qty: 18, unit: 'طن' },
      { name: 'إسمنت بورتلاند', qty: 55, unit: 'طن' },
      { name: 'رمل مغسول', qty: 90, unit: 'م³' },
    ],
    summary: [
      'إعلان عام من إسناد: 2026/1620/و ص/م ع خ ص و م-17 — بناء غرفة اجتماعات.',
      'التصنيف: المقاولات العمرانية والصيانة — الدرجتان الثانية والثالثة. مطابق لـ Skills.',
      'رسوم الكراسة 25 ر.ع وضمان بنكي 1٪، ونوع المناقصة عامة محلية.',
    ],
    conditions: [
      'آخر موعد لبيع الكراسة: 12 مايو 2026. إغلاق العطاء: 18 مايو 2026.',
      'الدرجة الثانية أو الثالثة إنشاءات عامة — Skills مؤهلة.',
      'تقدير تشغيلي للتجربة: قيمة 185 ألف ر.ع ومدة 6 أشهر (غير منشورة في لوحة إسناد).',
      'خطة محتوى محلي في العرض، وتوريد الحديد والإسمنت من موردين مسجّلين محلياً ما أمكن.',
    ],
    sourceText: `إعلان عام من منصة إسناد (etendering.tenderboard.gov.om) — المناقصات المطروحة
رقم المناقصة: 2026/1620/و ص/م ع خ ص و م-17
اسم المناقصة: بناء غرفة الاجتماعات في
الجهة: وزارة الصحة
فئة المشتريات: المقاولات العمرانية والصيانة [الثانية, الثالثة]
نوع المناقصة: عامة [Local]
تاريخ انتهاء بيع الكراسة: 12-05-2026
آخر موعد لتقديم العطاء: 18-05-2026
رسوم الكراسة: 25 ر.ع
الضمان البنكي: 1%
المصدر: https://etendering.tenderboard.gov.om/product/publicDash?viewFlag=NewTenders

نطاق العمل (مستخرج لأغراض التجربة من طبيعة الإعلان الإنشائي):
إنشاء غرفة اجتماعات بمبنى تابع لوزارة الصحة، تشمل أعمال الهيكل الخرساني والتشطيبات والكهرباء الخفيفة.
المواد التقريبية: 18 طن حديد تسليح، 55 طن إسمنت بورتلاند، 90 م³ رمل مغسول.
نسبة القيمة المحلية المضافة المستهدفة في العرض: 30%.`,
  },
  {
    id: '2026-630',
    title: 'إضافة 7 فصول دراسية وغرفتي خدمات',
    authority: 'وزارة التربية والتعليم',
    platform: esnad,
    city: 'مسقط',
    category: 'مقاولات عمرانية وصيانة',
    gradeMin: 1,
    gradeMax: 2,
    valueOmr: 620_000,
    deadline: '2026-09-15',
    durationMonths: 10,
    bondPercent: 1,
    status: 'fit',
    icvRequired: 35,
    requiredMaterials: [
      { name: 'حديد تسليح', qty: 85, unit: 'طن' },
      { name: 'إسمنت بورتلاند', qty: 240, unit: 'طن' },
      { name: 'بلوك إسمنتي', qty: 18_000, unit: 'حبة' },
    ],
    summary: [
      'إعلان قادم في إسناد برقم داخلي 95928: 2026/630/و ت ت/ م ر -128.',
      'إضافة سبعة فصول دراسية وغرفتي خدمات — مقاولات عمرانية درجات أولى وثانية.',
      'درجة Skills الثانية داخل النطاق؛ النظام يجهّز تنبيه واتساب للمدير.',
    ],
    conditions: [
      'الجهة المعلنة في اللوحة: وزارة التعليم / وزارة التربية والتعليم.',
      'التصنيف المطلوب: الأولى والثانية. Skills (درجة ثانية) مؤهلة.',
      'تقدير تشغيلي للتجربة: 620 ألف ر.ع و10 أشهر تنفيذ.',
      'ICV مستهدف 35٪ مع إثبات شراء مواد محلية للهيكل.',
    ],
    sourceText: `إعلان عام من منصة إسناد — المناقصات القادمة (Upcoming Tenders)
الرقم الداخلي: 95928
رقم المناقصة: 2026/630/و ت ت/ م ر -128
اسم المناقصة: إضافة 7 فصول دراسية وغرفتي…
الجهة: وزارة التعليم
فئة المشتريات: المقاولات العمرانية والصيانة [الأولى, الثانية]
المصدر: https://etendering.tenderboard.gov.om/product/publicDash?viewFlag=UpcomingTenders

نطاق العمل (مستخرج لأغراض التجربة):
إنشاء سبعة فصول دراسية وغرفتي خدمات ملحقة، بأعمال مدنية وهيكل خرساني وتشطيبات مدرسية.
المواد التقريبية: 85 طن حديد تسليح، 240 طن إسمنت، 18,000 بلوك إسمنتي.
نسبة ICV المستهدفة: 35%.`,
  },
  {
    id: '2026-3-khasab',
    title: 'تصميم وتنفيذ ميدان خصب — محافظة مسندم',
    authority: 'مكتب وزير الدولة ومحافظ مسندم',
    platform: esnad,
    city: 'خصب',
    category: 'مقاولات عمرانية وصيانة',
    gradeMin: 2,
    gradeMax: 3,
    valueOmr: 780_000,
    deadline: '2026-10-06',
    durationMonths: 12,
    bondPercent: 1,
    status: 'fit',
    icvRequired: 32,
    requiredMaterials: [
      { name: 'أسفلت', qty: 1_800, unit: 'طن' },
      { name: 'إنترلوك', qty: 4_200, unit: 'م²' },
      { name: 'إسمنت بورتلاند', qty: 90, unit: 'طن' },
    ],
    summary: [
      'إسناد 96220: 2026/3/م و د م م/ م ر -2 — تصميم وتنفيذ ميدان خصب.',
      'أعمال عمرانية في ولاية خصب، درجات ثانية وثالثة — مطابقة لـ Skills.',
      'يشمل التصميم والتنفيذ: أرصفة، إنارة، وأعمال سطح الميدان.',
    ],
    conditions: [
      'الجهة: مكتب وزير الدولة ومحافظ مسندم.',
      'التصنيف: المقاولات العمرانية والصيانة [الثانية, الثالثة].',
      'تقدير تشغيلي للتجربة: 780 ألف ر.ع و12 شهراً.',
      'يفضّل موردون محليون للأسفلت والإنترلوك لإثبات ICV.',
    ],
    sourceText: `إعلان عام من منصة إسناد — المناقصات القادمة
الرقم الداخلي: 96220
رقم المناقصة: 2026/3/م و د م م/ م ر -2
اسم المناقصة: تصميم وتنفيذ ميدان خصب بولاية…
الجهة: مكتب وزير الدولة ومحافظ مسندم
فئة المشتريات: المقاولات العمرانية والصيانة [الثانية, الثالثة]
المصدر: https://etendering.tenderboard.gov.om/product/publicDash?viewFlag=UpcomingTenders

نطاق العمل (مستخرج لأغراض التجربة):
تصميم وتنفيذ ميدان عام في ولاية خصب يشمل أعمال الرصف والإنترلوك والإنارة والبنية السطحية.
المواد التقريبية: 1,800 طن أسفلت، 4,200 م² إنترلوك، 90 طن إسمنت.
نسبة ICV المستهدفة: 32%.`,
  },
  {
    id: '17-2024-GSTB',
    title: 'توسعة طريق مسقط السريع',
    authority: 'وزارة النقل والاتصالات وتقنية المعلومات',
    platform: esnad,
    city: 'مسقط',
    category: 'مقاولات الموانئ والطرق والجسور',
    gradeMin: 1,
    gradeMax: 1,
    valueOmr: 157_200_000,
    deadline: '2024-10-22',
    durationMonths: 36,
    bondPercent: 1,
    status: 'unfit',
    icvRequired: 40,
    requiredMaterials: [
      { name: 'أسفلت', qty: 85_000, unit: 'طن' },
      { name: 'حديد تسليح', qty: 12_000, unit: 'طن' },
      { name: 'خرسانة جاهزة', qty: 95_000, unit: 'م³' },
    ],
    summary: [
      'إعلان عام NIT: 17/2024/GSTB — Tender ID 48386 — Widening of Muscat Expressway.',
      'فئة طرق وجسور، درجة ممتازة فقط. خارج تصنيف Skills (الدرجة الثانية).',
      'قيمة الترسية المنشورة لاحقاً تجاوزت 157.2 مليون ر.ع — لن يُرسل واتساب.',
    ],
    conditions: [
      'تاريخ نشر الكراسة: 20 مارس 2024. إغلاق العطاء: 22 أكتوبر 2024.',
      'رسوم الكراسة 1,500 ر.ع. نوع المناقصة دولية. الدرجة: الممتازة.',
      'النطاق المنشور: توسعة الطريق وإعادة تأهيل التقاطعات والجسور بين القرم وحلبان.',
      'مجـان يستبعدها تلقائياً لأن Skills ليست درجة ممتازة/أولى حصرية.',
    ],
    sourceText: `إعلان عام من منصة إسناد — Notice Inviting Tender
Tender ID: 48386
رقم المناقصة: 17/2024/GSTB
العنوان بالإنجليزية: Widening of Muscat Expressway
العنوان بالعربية: توسعة طريق مسقط السريع
الجهة: Ministry of Transport Communications and Information Technology
فئة المشتريات: Construction of Ports Roads Bridges Railways Dams and Maintenance
الدرجة المطلوبة: Excellent
المحافظة: مسقط
نوع المناقصة: International
رسوم الكراسة: 1,500.000 ر.ع
بيع الكراسة: من 20-03-2024 إلى 03-04-2024
إغلاق تقديم العطاء: 22-10-2024 10:00
المصدر: https://etendering.tenderboard.gov.om/product/nitParameterView (tenderNo=48386)

قيمة الترسية اللاحقة المنشورة من هيئة المشاريع والمناقصات والمحتوى المحلي: أكثر من 157.2 مليون ر.ع (مشروع توسعة طريق مسقط السريع من تقاطع حديقة القرم الطبيعية إلى تقاطع حلبان).
المصدر الإضافي: https://www.ptlc.gov.om/en/Pages/News-Detail.aspx?id=108`,
  },
  {
    id: '2026-286',
    title: 'شراء مواد للصيانة',
    authority: 'جامعة التقنية والعلوم التطبيقية',
    platform: esnad,
    city: 'مسقط',
    category: 'توريدات',
    gradeMin: 1,
    gradeMax: 4,
    valueOmr: 28_000,
    deadline: '2026-05-10',
    durationMonths: 2,
    bondPercent: 0,
    status: 'fit',
    icvRequired: 25,
    requiredMaterials: [
      { name: 'إسمنت بورتلاند', qty: 20, unit: 'طن' },
      { name: 'دهانات خارجية', qty: 420, unit: 'لتر' },
      { name: 'حديد تسليح 12 مم', qty: 8, unit: 'طن' },
    ],
    summary: [
      'إسناد: 2026/286/ج ت ع ت/ك ت م م ع -39 — إعادة طرح — شراء مواد للصيانة.',
      'توريدات مفتوحة لكل الدرجات بما فيها الثانية. مناسبة لتوريد مواد Skills.',
      'مخصّصة للمؤسسات الصغيرة والمتوسطة المحلية.',
    ],
    conditions: [
      'الجهة: جامعة التقنية والعلوم التطبيقية.',
      'فئة التوريدات [الممتازة حتى الرابعة]. نوع: مؤسسات صغيرة ومتوسطة [Local].',
      'انتهاء بيع الكراسة: 09-05-2026. إغلاق العطاء: 10-05-2026.',
      'تقدير تشغيلي للتجربة: 28 ألف ر.ع لمواد صيانة مباني.',
    ],
    sourceText: `إعلان عام من منصة إسناد — المناقصات المطروحة
رقم المناقصة: 2026/286/ج ت ع ت/ك ت م م ع -39- اعادة طرح - 1
اسم المناقصة: شراء مواد للصيانة
الجهة: جامعة التقنية والعلوم التطبيقية
فئة المشتريات: التوريدات [الممتازة, الأولى, الثانية, الثالثة, الرابعة]
نوع المناقصة: مؤسسات صغيرة و المتوسطة [Local]
تاريخ انتهاء بيع الكراسة: 09-05-2026
آخر موعد لتقديم العطاء: 10-05-2026
المصدر: https://etendering.tenderboard.gov.om/product/publicDash?viewFlag=NewTenders

نطاق التوريد (مستخرج لأغراض التجربة من عنوان «مواد للصيانة»):
توريد مواد بناء وصيانة: إسمنت، حديد تسليح خفيف، ودهانات لمباني الجامعة.
المواد التقريبية: 20 طن إسمنت، 8 طن حديد 12 مم، 420 لتر دهان خارجي.
نسبة ICV المستهدفة: 25%.`,
  },
]

export const suppliers: Supplier[] = [
  {
    id: 'sup-omansteel',
    name: 'حديد عُمان',
    type: 'مواد',
    city: 'صحار',
    local: true,
    sme: false,
    icvCertified: true,
    icvScore: 86,
    omanWorkforce: 64,
    category: 'حديد تسليح',
    certificateId: 'ICV-OM-4412',
    icvExpiresOn: '2027-03-31',
    rating: 5,
    onTimePercent: 94,
    deals: 12,
    lastProject: 'هيكل مبنى إداري — الوطية',
  },
  {
    id: 'sup-importsteel',
    name: 'الخليج للاستيراد المعدني',
    type: 'مواد',
    city: 'مسقط',
    local: false,
    sme: false,
    icvCertified: false,
    icvScore: 12,
    omanWorkforce: 18,
    category: 'حديد تسليح',
    certificateId: '—',
    rating: 2,
    onTimePercent: 71,
    deals: 8,
    lastProject: 'توريد حديد — بركاء',
  },
  {
    id: 'sup-omancement',
    name: 'إسمنت عُمان',
    type: 'مواد',
    city: 'الرسيل',
    local: true,
    sme: false,
    icvCertified: true,
    icvScore: 79,
    omanWorkforce: 58,
    category: 'إسمنت',
    certificateId: 'ICV-OM-2281',
    icvExpiresOn: '2027-06-30',
    rating: 5,
    onTimePercent: 96,
    deals: 20,
    lastProject: 'خرسانات خزان — نزوى',
  },
  {
    id: 'sup-dhofaragg',
    name: 'ظفار للحصى والرمال',
    type: 'مواد',
    city: 'صلالة',
    local: true,
    sme: true,
    icvCertified: true,
    icvScore: 91,
    omanWorkforce: 82,
    category: 'ركام ورمال',
    certificateId: 'ICV-SME-901',
    icvExpiresOn: '2027-01-15',
    rating: 4,
    onTimePercent: 89,
    deals: 6,
    lastProject: 'رصف داخلي — صلالة',
  },
  {
    id: 'sup-electro',
    name: 'الباطن للكهرباء — مؤسسة عمانية',
    type: 'باطن',
    city: 'السيب',
    local: true,
    sme: true,
    icvCertified: true,
    icvScore: 74,
    omanWorkforce: 71,
    category: 'أعمال كهربائية',
    certificateId: 'ICV-SUB-118',
    icvExpiresOn: '2026-11-30',
    rating: 4,
    onTimePercent: 88,
    deals: 5,
    lastProject: 'كهرباء مدرسة — السيب',
  },
  {
    id: 'sup-hvac-import',
    name: 'جلف كول للتكييف',
    type: 'باطن',
    city: 'مسقط',
    local: false,
    sme: false,
    icvCertified: false,
    icvScore: 21,
    omanWorkforce: 22,
    category: 'تكييف',
    certificateId: '—',
    rating: 3,
    onTimePercent: 76,
    deals: 3,
    lastProject: 'تكييف مكاتب — الخوض',
  },
  {
    id: 'sup-muscatsteel',
    name: 'مسقط ستيل للتجارة',
    type: 'مواد',
    city: 'مسقط',
    local: true,
    sme: true,
    icvCertified: true,
    icvScore: 68,
    omanWorkforce: 54,
    category: 'حديد تسليح',
    certificateId: 'ICV-OM-1188',
    icvExpiresOn: '2025-12-31',
    spendOmr: 52_000,
    rating: 3,
    onTimePercent: 80,
    deals: 4,
    lastProject: 'حديد خفيف — مسقط',
  },
]

export const spend: SpendLine[] = [
  { id: 'sp1', item: 'حديد تسليح', supplierId: 'sup-importsteel', amount: 186_000 },
  { id: 'sp2', item: 'إسمنت', supplierId: 'sup-omancement', amount: 94_000 },
  { id: 'sp3', item: 'ركام ورمال', supplierId: 'sup-dhofaragg', amount: 41_000 },
  { id: 'sp4', item: 'أعمال كهربائية', supplierId: 'sup-electro', amount: 67_000 },
  { id: 'sp5', item: 'تكييف', supplierId: 'sup-hvac-import', amount: 58_000 },
  { id: 'sp6', item: 'حديد تسليح', supplierId: 'sup-muscatsteel', amount: 52_000 },
]

export const demoMatches: Record<'cement' | 'steel' | 'icv', InvoiceMatch> = {
  cement: {
    invoiceNo: 'INV-SEED-01',
    vendor: 'إسمنت عُمان',
    item: 'إسمنت بورتلاند — طن',
    invoiceQty: 80,
    invoicePrice: 36.5,
    poNo: 'PO-2026-201',
    poQty: 80,
    poPrice: 36.5,
    grnNo: 'GRN-8901',
    grnQty: 80,
    kind: 'ok',
    note: 'الفاتورة مطابقة تماماً لأمر الشراء وإيصال المستودع. اعتماد الصرف — تظهر بالأخضر.',
    pdfUrl: '/invoices/INV-SEED-01-cement-ok.pdf',
  },
  steel: {
    invoiceNo: 'INV-SEED-02',
    vendor: 'الخليج للاستيراد المعدني',
    item: 'حديد تسليح 16 مم — طن',
    invoiceQty: 40,
    invoicePrice: 253,
    poNo: 'PO-2026-202',
    poQty: 40,
    poPrice: 248,
    grnNo: 'GRN-8902',
    grnQty: 40,
    kind: 'price',
    note: 'سعر طن الحديد في الفاتورة أعلى بـ 5 ر.ع من أمر الشراء (248 → 253). أوقف الصرف — تظهر بالأحمر.',
    pdfUrl: '/invoices/INV-SEED-02-steel-plus5.pdf',
  },
  icv: {
    invoiceNo: 'INV-SEED-03',
    vendor: 'مسقط ستيل للتجارة',
    item: 'حديد تسليح 12 مم — طن',
    invoiceQty: 25,
    invoicePrice: 241,
    poNo: 'PO-2026-203',
    poQty: 25,
    poPrice: 241,
    grnNo: 'GRN-8903',
    grnQty: 25,
    kind: 'icv',
    note: 'السعر والكمية مطابقان، لكن شهادة ICV-OM-1188 انتهت في 31 ديسمبر 2025. تنبيه للمدير — لا تُحتسب في نسبة الشركة.',
    pdfUrl: '/invoices/INV-SEED-03-icv-expired.pdf',
  },
}

export const demoInvoices = Object.values(demoMatches)

/** نبض أسبوعي — مناقصات مكتشفة آخر 7 أيام (تجريبي) */
export const weeklyPulse = [
  { day: 'س', count: 2 },
  { day: 'أ', count: 4 },
  { day: 'إ', count: 3 },
  { day: 'ث', count: 5 },
  { day: 'أ', count: 2 },
  { day: 'خ', count: 6 },
  { day: 'ج', count: 4 },
]

/** سجل أسعار شهرية — حديد / إسمنت */
export const priceDrift = [
  { month: 'فبر', steel: 242, cement: 35.2 },
  { month: 'مار', steel: 245, cement: 35.5 },
  { month: 'أبر', steel: 248, cement: 35.8 },
  { month: 'ماي', steel: 250, cement: 36.0 },
  { month: 'يون', steel: 249, cement: 36.2 },
  { month: 'يول', steel: 252, cement: 36.4 },
  { month: 'أغس', steel: 253, cement: 36.5 },
]

export const projectDeliveries = [
  { id: 'del-1', date: '2026-09-12', title: 'تسليم ابتدائي — صيانة مدارس الداخلية' },
  { id: 'del-2', date: '2026-10-01', title: 'مرحلة هيكل — مبنى إداري الوطية' },
]

export const bidDocuments = [
  'شهادة تصنيف الدرجة الثانية',
  'شهادة ICV سارية للشركة',
  'ضمان بنكي ابتدائي',
  'السجل التجاري',
  'خبرات مماثلة (عقود سابقة)',
  'خطة السلامة والموقع',
]

/** بذرة سجل النشاط — تُحمَّل مرة عند أول تشغيل */
export const auditSeed = [
  {
    id: 'aud-seed-1',
    at: '2026-08-20T08:12:00.000Z',
    actorId: 'user-manager',
    actorName: 'مدير الشركة',
    roleLabel: 'مدير',
    action: 'approve_invoice' as const,
    summary: 'اعتماد صرف فاتورة INV-SEED-01 (إسمنت مطابق)',
    ref: 'INV-SEED-01',
  },
  {
    id: 'aud-seed-2',
    at: '2026-08-20T08:18:00.000Z',
    actorId: 'user-manager',
    actorName: 'مدير الشركة',
    roleLabel: 'مدير',
    action: 'block_invoice' as const,
    summary: 'إيقاف صرف فاتورة INV-SEED-02 (حديد +5 ر.ع)',
    ref: 'INV-SEED-02',
  },
  {
    id: 'aud-seed-3',
    at: '2026-08-20T09:05:00.000Z',
    actorId: 'user-manager',
    actorName: 'مدير الشركة',
    roleLabel: 'مدير',
    action: 'icv_alert' as const,
    summary: 'تنبيه شهادة ICV منتهية — INV-SEED-03',
    ref: 'INV-SEED-03',
  },
]

export function isIcvExpired(supplier: Supplier, asOf = '2026-08-21') {
  return Boolean(supplier.icvExpiresOn && supplier.icvExpiresOn < asOf)
}

export function supplierById(id: string) {
  return suppliers.find((s) => s.id === id)
}

export function calcIcv() {
  const total = spend.reduce((sum, line) => sum + line.amount, 0)
  let weighted = 0

  for (const line of spend) {
    const supplier = supplierById(line.supplierId)
    if (!supplier) continue
    const share = line.amount / total
    const local = supplier.local ? 1 : 0.15
    const sme = supplier.sme ? 0.08 : 0
    const cert =
      supplier.icvCertified && !isIcvExpired(supplier) ? supplier.icvScore / 100 : 0.1
    const labor = supplier.omanWorkforce / 100
    weighted += share * (local * 0.45 + cert * 0.3 + labor * 0.17 + sme)
  }

  return {
    total,
    percent: Math.round(weighted * 1000) / 10,
  }
}

export function fitTenders() {
  return tenders.filter((t) => t.gradeMin <= company.grade && company.grade <= t.gradeMax)
}
