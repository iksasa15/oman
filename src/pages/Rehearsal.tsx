import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, ChevronLeft, ChevronRight, FileDown, Maximize2, Minimize2 } from 'lucide-react'
import { tenders } from '../data'
import { isFit } from '../lib/skills'
import { useUi } from '../lib/ui'
import { useSkillsData } from '../lib/useSkillsData'
import { exportWeeklyReport } from '../lib/pdfReport'
import { Card } from '../components/Layout'

/** القسم 6 — مسار العرض المحدّث في الاجتماع */
const steps = [
  {
    who: 'الجميع',
    title: 'الوضع التقديمي',
    to: '/rehearsal',
    action: 'ابدأ من هنا بملء الشاشة. تنقّل بالأسهم فقط — بدون شريط جانبي.',
  },
  {
    who: 'المبرمجة',
    title: 'غرفة العمليات — Bento',
    to: '/',
    action: 'أظهر Hero لأقرب فرصة + قرارات اليوم + Weekly Pulse.',
  },
  {
    who: 'المبرمجة + المسوّقة',
    title: 'المناقصات + ⌘K',
    to: '/tenders',
    action: 'ابحث ⌘K عن مناقصة، افرز حسب Fit Score، واعرض المستبعدة (طريق مسقط السريع).',
  },
  {
    who: 'المبرمجة',
    title: 'تفاصيل + Checklist + تقرير عطاء',
    to: '/tenders/2026-1620',
    action: 'تبويبات الكراسة، علّم المستندات، صدّر تقرير عطاء PDF.',
  },
  {
    who: 'المبرمجة',
    title: 'تنبيه واتساب',
    to: '/',
    action: 'من لوحة التحكم أرسل واتساب لأقرب فرصة — الرسالة جاهزة على الهاتف.',
  },
  {
    who: 'المبرمجة + المسوّقة',
    title: 'الحارس المالي',
    to: '/guardian',
    action: 'الفواتير الثلاث بالترتيب: أخضر → أحمر → ذهبي + سجل انحراف الأسعار.',
  },
  {
    who: 'المسوّقة',
    title: 'القيمة المحلية المضافة + ماذا لو',
    to: '/icv',
    action: 'أظهر مؤشر الثقة ومحاكي تحويل مورد أجنبي لمحلي — نقطة تفاوض قوية.',
  },
  {
    who: 'الجميع',
    title: 'الموردون + التقويم',
    to: '/suppliers',
    action: 'شوف قد وش النظام صار متكامل — ثم افتح التقويم الموحّد.',
  },
  {
    who: 'المبرمجة',
    title: 'استخراج سريع',
    to: '/extract',
    action: 'استخرج من نص أو ملف — يظهر في سجل العمليات.',
  },
  {
    who: 'الجميع',
    title: 'التقرير الأسبوعي PDF',
    to: '/',
    action: 'من الهيدر اضغط «تقرير أسبوعي» — ختام مبهر للإدارة/البنك.',
    weekly: true,
  },
  {
    who: 'الجميع',
    title: 'اتفاقية السرية',
    to: '/nda',
    action: 'إن لزم التوقيع قبل مشاركة الشاشات.',
  },
]

export function Rehearsal() {
  const fitCount = tenders.filter(isFit).length
  const { presentation, setPresentation } = useUi()
  const { tenders: liveTenders, invoices, suppliers, icv, auditLog, pushAudit } = useSkillsData()
  const [slide, setSlide] = useState(0)

  useEffect(() => {
    if (!presentation) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        setSlide((s) => Math.min(steps.length - 1, s + 1))
      }
      if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        setSlide((s) => Math.max(0, s - 1))
      }
      if (e.key === 'Escape') setPresentation(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [presentation, setPresentation])

  useEffect(() => {
    return () => setPresentation(false)
  }, [setPresentation])

  function runWeekly() {
    exportWeeklyReport({
      tenders: liveTenders,
      invoices,
      suppliers,
      icvPercent: icv.percent,
      icvTotal: icv.total,
      auditCount: auditLog.length,
    })
    pushAudit('export_report', 'تصدير التقرير الأسبوعي الشامل PDF (من البروفة)')
  }

  if (presentation) {
    const step = steps[slide]
    return (
      <div className="mx-auto flex min-h-[80svh] max-w-4xl flex-col justify-center">
        <p className="text-sm text-gold">
          القسم 6 · الوضع التقديمي · {slide + 1} / {steps.length}
        </p>
        <h2 className="siraj-h1 mt-4 text-4xl sm:text-5xl">{step.title}</h2>
        <p className="mt-2 text-muted">{step.who}</p>
        <p className="mt-8 text-xl leading-9 text-ink">{step.action}</p>
        <div className="mt-12 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setSlide((s) => Math.max(0, s - 1))}
            disabled={slide === 0}
            className="inline-flex items-center gap-2 border border-line bg-paper px-4 py-3 disabled:opacity-40"
          >
            <ChevronRight size={18} /> السابق
          </button>
          <button
            type="button"
            onClick={() => setSlide((s) => Math.min(steps.length - 1, s + 1))}
            disabled={slide === steps.length - 1}
            className="inline-flex items-center gap-2 bg-forest px-4 py-3 font-semibold text-paper disabled:opacity-40"
          >
            التالي <ChevronLeft size={18} />
          </button>
          {'weekly' in step && step.weekly ? (
            <button
              type="button"
              onClick={runWeekly}
              className="inline-flex items-center gap-2 border border-forest/30 bg-ok-soft px-4 py-3 text-sm font-semibold text-forest"
            >
              <FileDown size={16} /> تصدير التقرير الآن
            </button>
          ) : (
            <Link to={step.to} className="text-sm font-semibold text-forest underline">
              افتح الصفحة
            </Link>
          )}
          <button
            type="button"
            onClick={() => setPresentation(false)}
            className="ms-auto inline-flex items-center gap-2 text-sm text-muted"
          >
            <Minimize2 size={16} /> خروج (Esc)
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-forest">القسم 6 — مسار العرض</p>
          <h2 className="siraj-h1 mt-1">بروفة الاجتماع</h2>
          <p className="mt-2 max-w-2xl text-muted">
            11 خطوة مطابقة لمسار الاجتماع المحدّث. فعّل الوضع التقديمي لملء الشاشة.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSlide(0)
            setPresentation(true)
          }}
          className="inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-sm font-semibold text-paper"
        >
          <Maximize2 size={16} />
          الوضع التقديمي
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-muted">مناقصات التجربة</p>
          <p className="mt-1 text-2xl font-bold siraj-money">{tenders.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">مناسبة لـ Skills</p>
          <p className="mt-1 text-2xl font-bold text-ok siraj-money">{fitCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">خطوات العرض</p>
          <p className="mt-1 text-2xl font-bold siraj-money">{steps.length}</p>
        </Card>
      </div>

      <ol className="grid gap-3">
        {steps.map((step, index) => (
          <Card key={step.title} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">
                  الخطوة {index + 1} · {step.who}
                </p>
                <h3 className="mt-1 flex items-center gap-2 text-lg font-bold">
                  <CheckCircle2 size={18} className="text-forest" />
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.action}</p>
              </div>
              {'weekly' in step && step.weekly ? (
                <button
                  type="button"
                  onClick={runWeekly}
                  className="border border-forest/30 bg-ok-soft px-3 py-2 text-sm font-semibold text-forest"
                >
                  تصدير PDF
                </button>
              ) : (
                <Link
                  to={step.to}
                  className="border border-forest/30 bg-ok-soft px-3 py-2 text-sm font-semibold text-forest"
                >
                  افتح
                </Link>
              )}
            </div>
          </Card>
        ))}
      </ol>
    </div>
  )
}
