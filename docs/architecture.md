# القسم 4 — البنية التقنية (مجـان AI / سِراج)

خريطة الملفات وفق خطة إعادة التصميم. كل المسارات أدناه موجودة وتعمل محلياً بدون قاعدة بيانات.

## الملفات الأساسية

| الملف | الدور |
|---|---|
| `src/theme/tokens.ts` | Design Tokens: ألوان، مسافات، خطوط، dark |
| `src/lib/fitScore.ts` | درجة الملاءمة لكل مناقصة |
| `src/lib/icvSimulator.ts` | محاكي «ماذا لو» ICV |
| `src/lib/pdfReport.ts` | موجز صباح + عطاء + أسبوعي + محاسب (PDF عبر طباعة) |
| `src/lib/alerts.ts` | قنوات تنبيه واتساب / بريد / SMS |
| `src/lib/roles.ts` | أدوار جاهزة (مدير، محاسب، مشتريات) |
| `src/hooks/useTheme.tsx` | الوضع الداكن / الفاتح |
| `src/pages/Suppliers.tsx` | لوحة الموردين |
| `src/pages/CalendarView.tsx` | التقويم الموحّد |
| `src/components/NotificationCenter.tsx` | جرس الإشعارات |
| `src/components/CommandPalette.tsx` | بحث ⌘K |
| `src/data.ts` | بيانات موسّعة: تقييمات، `priceDrift`، `weeklyPulse`، `auditSeed` |

## توافق خلفي

- `src/lib/printReport.ts` و `src/lib/weeklyReport.ts` يعيدان التصدير من `pdfReport.ts`.

## مكتبات مقترحة vs ما يُستخدم الآن

| مقترح | الوضع الحالي في MVP |
|---|---|
| `recharts` | `Sparkline` SVG خفيف |
| `jspdf` / `react-pdf` | `pdfReport.printHtml` (نافذة طباعة RTL) |
| `cmdk` | `CommandPalette` مخصّص |
| `date-fns` + locale عربي | تنسيق محلي عبر `Intl` + أسماء أشهر عربية |

يمكن استبدال أي طبقة لاحقاً بنفس الواجهات دون كسر الصفحات.
