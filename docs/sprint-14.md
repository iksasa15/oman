# خطة 14 يوماً — حالة التنفيذ

مرجع: القسم 5 من `docs/MAJAN_AI_REDESIGN_PLAN.md`

## الأسبوع 1

| اليوم | الهدف | الحالة | Commit مقترح |
|---|---|---|---|
| 1 | إعداد نظام التصميم (Tokens + خطوط + Button/Card RTL) | ✅ | `day-01: siraj tokens + fonts + button/card preview` |
| 2 | مكونات DS + `/components-preview` | ✅ | `day-02: design system button badge card input table` |
| 3 | Layout + Sidebar + Blueprint + إشعارات | ✅ | `day-03: siraj layout sidebar + notification center` |
| 4 | Dashboard Bento + Weekly Pulse | ✅ | `day-04: bento dashboard + weekly pulse` |
| 5 | قرارات اليوم + موجز PDF | ✅ | `day-05: today decisions + morning brief pdf` |
| 6 | Tenders table + Fit Score | ✅ | `day-06: tenders smart table + fit score` |
| 7 | مراجعة أسبوع 1 | ✅ | `week-1: siraj design system + bento + tenders fit score` |

## الأسبوع 2

| اليوم | الهدف | الحالة |
|---|---|---|
| 8–13 | Tabs · Guardian · ICV · Suppliers · Calendar · ⌘K · Audit · Dark · PDF · Presentation | ✅ |
| 14 | تلميع + site-guide | ⏳ |

## يوم 2 — DoD

- [x] `src/components/ui/Button.tsx`
- [x] `src/components/ui/Badge.tsx` (ok / alert / gold)
- [x] `src/components/ui/Card.tsx` (زاوية قص)
- [x] `src/components/ui/Input.tsx` (+ Textarea / Select)
- [x] `src/components/ui/Table.tsx`
- [x] `/components-preview` يعرض كل الحالات

## يوم 3 — DoD

- [x] Sidebar charcoal + هوية سِراج + تنقل كامل
- [x] Blueprint Grid على `/` فقط (`.siraj-blueprint`)
- [x] مركز الإشعارات في الهيدر (`NotificationCenter`)
- [x] تنقل بين الصفحات بدون كسر تخطيط (sidebar sticky + header sticky)

## يوم 4 — DoD

- [x] Bento Grid على `/` + Hero Card (Emerald 900 / forest-2)
- [x] Weekly Pulse Sparkline من `weeklyPulse` في `data.ts`
- [x] بدون overflow أفقي على الموبايل (`min-w-0` / `break-words` / sparkline مرن)

## يوم 5 — DoD

- [x] قرارات اليوم تُجمع من فواتير موقوفة + ICV + مواعيد ≤48س
- [x] تصدير موجز الصباح PDF عبر `pdfReport.exportMorningBrief`
- [x] فحص فاتورة في `/guardian` → `upsertInvoice` → القائمة تتحدث فوراً (نفس Context)

## يوم 6 — DoD

- [x] جدول `/tenders` مع فرز القيمة / الأيام / الملاءمة (رؤوس قابلة للنقر)
- [x] `fitScore.ts` + ألوان متدرّجة (≥70 أخضر · 45–69 ذهبي · &lt;45 أحمر)
- [x] فلترة مدينة/جهة + تبديل بطاقات

## يوم 7 — DoD

- [x] مراجعة RTL / موبايل / وضع داكن — `docs/week-1-review.md`
- [x] Commit: `week-1: siraj design system + bento + tenders fit score`
- [x] Build نظيف (تحذيرات Fast Refresh فقط، لا أخطاء)
