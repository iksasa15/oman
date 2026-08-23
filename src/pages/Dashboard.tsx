import { Link } from 'react-router-dom'
import { ArrowLeft, CheckSquare, FileDown, Square } from 'lucide-react'
import { company, isIcvExpired, weeklyPulse } from '../data'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { exportMorningBrief as printMorningBrief } from '../lib/pdfReport'
import { classifyInvoice } from '../lib/invoiceClassify'
import { Card, Stat } from '../components/Layout'
import { Button } from '../components/ui'
import { IcvGauge } from '../components/IcvGauge'
import { Sparkline } from '../components/Sparkline'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'
import { WhatsAppAlertsSubscribe } from '../components/WhatsAppAlertsSubscribe'

/** يوم 4–5: Bento + قرارات اليوم من مصدر البيانات الحي */
export function Dashboard() {
  const {
    tenders,
    invoices,
    icv,
    suppliers,
    trackedIds,
    decisionDone,
    setDecisionDone,
    tolerance,
  } = useSkillsData()

  const fits = tenders.filter(isFit)
  const blocked = invoices.filter((item) => classifyInvoice(item, tolerance) === 'alert')
  const icvAlerts = invoices.filter((item) => item.kind === 'icv')
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = fits.filter((tender) => tender.deadline >= today)
  const nearest = [...(upcoming.length ? upcoming : fits)].sort((a, b) =>
    a.deadline.localeCompare(b.deadline),
  )[0]
  const tracked = tenders.filter((t) => trackedIds.includes(t.id))
  const urgentTenders = fits.filter((t) => {
    const d = daysLeft(t.deadline)
    return d >= 0 && d <= 2
  })
  const expiredSuppliers = suppliers.filter((s) => isIcvExpired(s))

  // يُعاد بناؤه من invoices مباشرة — أي فحص في /guardian ينعكس فوراً
  const decisions = [
    ...blocked.map((inv) => ({
      id: `inv-${inv.invoiceNo}`,
      label: `فاتورة موقوفة: ${inv.invoiceNo} — ${inv.vendor}`,
      href: '/guardian' as const,
      tone: 'alert' as const,
    })),
    ...icvAlerts.map((inv) => ({
      id: `icv-inv-${inv.invoiceNo}`,
      label: `تنبيه ICV على فاتورة: ${inv.invoiceNo} — ${inv.vendor}`,
      href: '/guardian' as const,
      tone: 'gold' as const,
    })),
    ...expiredSuppliers.map((s) => ({
      id: `icv-${s.id}`,
      label: `شهادة منتهية: ${s.name}`,
      href: '/icv' as const,
      tone: 'gold' as const,
    })),
    ...urgentTenders.map((t) => ({
      id: `tender-${t.id}`,
      label: `موعد مناقصة خلال 48 ساعة: ${t.title}`,
      href: `/tenders/${t.id}` as const,
      tone: 'ok' as const,
    })),
  ]

  const pendingCount = decisions.filter((d) => !decisionDone[d.id]).length
  const pulseTotal = weeklyPulse.reduce((s, d) => s + d.count, 0)

  function exportMorningBrief() {
    const open = decisions.filter((d) => !decisionDone[d.id])
    printMorningBrief({
      nearestTitle: nearest
        ? `${nearest.title} — ${omr(nearest.valueOmr)} — ${formatDate(nearest.deadline)}`
        : '—',
      fits: fits.length,
      tendersTotal: tenders.length,
      blocked: blocked.length,
      icvAlerts: icvAlerts.length + expiredSuppliers.length,
      icvPercent: icv.percent,
      decisionsHtml: open.map((d) => `<li>${d.label}</li>`).join('') || '<li>لا قرارات معلّقة</li>',
      trackedHtml:
        tracked.map((t) => `<li>${t.title} — ${formatDate(t.deadline)}</li>`).join('') ||
        '<li>لا متابعات</li>',
    })
  }

  const toneDot = {
    alert: 'bg-alert',
    gold: 'bg-gold',
    ok: 'bg-ok',
  }

  return (
    <div className="min-w-0 space-y-5 overflow-x-hidden">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-forest">لوحة العميل — Skills للمقاولات</p>
          <h2 className="siraj-h1 mt-1 break-words text-ink">غرفة عمليات مجـان AI</h2>
          <p className="mt-2 max-w-2xl text-muted">
            أقرب فرصة، قرارات اليوم، ونبض الأسبوع — ثلاث ركائز في شاشة واحدة.
          </p>
        </div>
        <Button tone="primary" cut onClick={exportMorningBrief} className="shrink-0">
          <FileDown size={16} />
          <span className="sm:hidden">موجز PDF</span>
          <span className="hidden sm:inline">تصدير موجز الصباح PDF</span>
        </Button>
      </div>

      <WhatsAppAlertsSubscribe />

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:gap-4 lg:grid-cols-12">
        {/* Hero */}
        <section className="relative min-w-0 overflow-hidden bg-forest-2 p-4 text-paper sm:p-6 lg:col-span-7 lg:row-span-2 siraj-cut">
          <p className="text-xs tracking-wide text-emerald-100/80">أقرب فرصة حية</p>
          {nearest ? (
            <>
              <h3 className="mt-3 break-words text-xl font-bold leading-snug sm:text-2xl lg:text-3xl">
                {nearest.title}
              </h3>
              <p className="mt-3 break-words text-sm text-emerald-100/85">
                {nearest.authority} · {nearest.city} ·{' '}
                <span className="siraj-money">{omr(nearest.valueOmr)}</span>
              </p>
              <p className="mt-2 text-sm">
                آخر موعد {formatDate(nearest.deadline)} — متبقٍ{' '}
                <span className="font-bold text-gold-100">{daysLeft(nearest.deadline)}</span> يوماً
              </p>
              <ul className="mt-4 hidden space-y-1.5 text-sm text-emerald-50/80 sm:block">
                {nearest.summary.slice(0, 2).map((line) => (
                  <li key={line} className="break-words">
                    • {line}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex min-w-0 flex-wrap gap-2 sm:gap-3">
                <SendWhatsAppButton tender={nearest} />
                <Link
                  to={`/tenders/${nearest.id}`}
                  className="inline-flex items-center gap-2 border border-white/25 px-3 py-2 text-sm font-semibold sm:px-4"
                >
                  ملخص الكراسة
                  <ArrowLeft size={16} />
                </Link>
              </div>
            </>
          ) : (
            <p className="mt-4">لا فرص مناسبة حالياً</p>
          )}
        </section>

        {/* Weekly Pulse */}
        <Card className="min-w-0 p-4 sm:p-5 lg:col-span-5">
          <p className="siraj-caption">مؤشر الأسبوع — Weekly Pulse</p>
          <p className="mt-1 text-sm text-muted">مناقصات مكتشفة · آخر 7 أيام</p>
          <div className="mt-4 flex min-w-0 items-end justify-between gap-2">
            <div className="min-w-0 flex-1 overflow-hidden">
              <Sparkline
                values={weeklyPulse.map((d) => d.count)}
                width={180}
                height={44}
                className="w-full"
              />
            </div>
            <p className="shrink-0 text-2xl font-bold text-forest siraj-money sm:text-3xl">
              {pulseTotal}
            </p>
          </div>
          <div className="mt-2 flex max-w-[180px] justify-between text-[10px] text-muted sm:max-w-none">
            {weeklyPulse.map((d, i) => (
              <span key={i}>{d.day}</span>
            ))}
          </div>
        </Card>

        <div className="grid min-w-0 grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
          <Stat label="مناسبات اليوم" value={String(fits.length)} hint={`من ${tenders.length}`} tone="ok" />
          <Stat
            label="موقوفة"
            value={String(blocked.length)}
            hint="حديد / إسمنت"
            tone={blocked.length ? 'alert' : 'ok'}
          />
        </div>

        {/* Today's Decisions */}
        <Card className="min-w-0 p-4 sm:p-5 lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-bold">قرارات اليوم</h3>
            <span className="text-xs text-muted">{pendingCount} معلّق</span>
          </div>
          <ul className="max-h-52 space-y-2 overflow-y-auto sm:max-h-56">
            {decisions.length === 0 ? (
              <li className="text-sm text-muted">لا قرارات عاجلة اليوم.</li>
            ) : (
              decisions.map((d) => {
                const done = Boolean(decisionDone[d.id])
                return (
                  <li key={d.id} className="flex min-w-0 items-start gap-2 text-sm">
                    <span className={`mt-2 size-1.5 shrink-0 rounded-full ${toneDot[d.tone]}`} />
                    <button
                      type="button"
                      onClick={() => setDecisionDone(d.id, !done)}
                      className="mt-0.5 shrink-0 text-forest"
                      aria-label="تعليم كمُنجز"
                    >
                      {done ? <CheckSquare size={18} /> : <Square size={18} />}
                    </button>
                    <Link
                      to={d.href}
                      className={`min-w-0 break-words leading-6 ${
                        done ? 'text-muted line-through' : 'text-ink hover:text-forest'
                      }`}
                    >
                      {d.label}
                    </Link>
                  </li>
                )
              })
            )}
          </ul>
        </Card>

        <Card className={`grid min-w-0 place-items-center p-3 sm:p-4 ${tracked.length ? 'lg:col-span-3' : 'lg:col-span-7'}`}>
          <IcvGauge percent={icv.percent} target={company.icvTarget} size={140} />
        </Card>

        {tracked.length > 0 ? (
          <Card className="min-w-0 p-4 sm:p-5 lg:col-span-4">
            <h3 className="font-bold">متابَعة</h3>
            <ul className="mt-3 space-y-2 text-sm">
              {tracked.map((t) => (
                <li key={t.id} className="min-w-0 break-words">
                  <Link to={`/tenders/${t.id}`} className="font-medium text-forest hover:underline">
                    {t.title}
                  </Link>
                  <span className="text-muted"> · {formatDate(t.deadline)}</span>
                </li>
              ))}
            </ul>
          </Card>
        ) : null}
      </div>
    </div>
  )
}
