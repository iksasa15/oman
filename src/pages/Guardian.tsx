import { useEffect, useRef, useState } from 'react'
import { Download, FileSpreadsheet, FileUp, LoaderCircle, ShieldAlert, ShieldCheck, Stamp } from 'lucide-react'
import { demoMatches, priceDrift } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { omr } from '../lib/format'
import { exportAccountantReport } from '../lib/pdfReport'
import { Card } from '../components/Layout'
import { Sparkline } from '../components/Sparkline'
import type { InvoiceMatch, MatchKind } from '../types'

const samples: {
  key: keyof typeof demoMatches
  label: string
  file: string
  tone: 'ok' | 'alert' | 'gold'
}[] = [
  { key: 'cement', label: 'فاتورة 1 — مطابقة تامة', file: '/invoices/INV-SEED-01-cement-ok.pdf', tone: 'ok' },
  { key: 'steel', label: 'فاتورة 2 — حديد +5 ر.ع', file: '/invoices/INV-SEED-02-steel-plus5.pdf', tone: 'alert' },
  { key: 'icv', label: 'فاتورة 3 — ICV منتهية', file: '/invoices/INV-SEED-03-icv-expired.pdf', tone: 'gold' },
]

const steps = ['قراءة الفاتورة', 'مطابقة أمر الشراء', 'مطابقة المستودع', 'فحص ICV']

function pickKind(name: string): keyof typeof demoMatches {
  const lower = name.toLowerCase()
  if (lower.includes('cement') || lower.includes('ok') || name.includes('إسمنت') || name.includes('اسمنت')) {
    return 'cement'
  }
  if (lower.includes('icv') || lower.includes('expired') || name.includes('منتهي') || name.includes('شهادة')) {
    return 'icv'
  }
  return 'steel'
}

function isBlocked(kind: MatchKind) {
  return kind === 'price' || kind === 'qty'
}

function sampleClass(tone: 'ok' | 'alert' | 'gold') {
  if (tone === 'ok') return 'border-forest/30 bg-ok-soft text-ok hover:bg-emerald-100'
  if (tone === 'gold') return 'border-gold/35 bg-gold-100 text-gold'
  return 'border-alert/30 bg-alert-soft text-alert'
}

function driftOverTolerance(
  match: InvoiceMatch,
  tolerance: number,
): boolean {
  if (match.kind !== 'price') return false
  const pct = ((match.invoicePrice - match.poPrice) / match.poPrice) * 100
  return pct > tolerance
}

export function Guardian() {
  const { invoices, upsertInvoice, tolerance, setTolerance } = useSkillsData()
  const [running, setRunning] = useState(false)
  const [step, setStep] = useState(0)
  const [fileName, setFileName] = useState<string | null>(null)
  const [result, setResult] = useState<InvoiceMatch | null>(null)
  const timers = useRef<number[]>([])
  const blocked = invoices.filter((item) => isBlocked(item.kind))
  const icvAlerts = invoices.filter((item) => item.kind === 'icv')

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id))
    timers.current = []
  }

  function run(key: keyof typeof demoMatches, name: string) {
    const match = demoMatches[key]
    clearTimers()
    setFileName(name)
    setResult(null)
    setRunning(true)
    setStep(0)
    timers.current = [
      window.setTimeout(() => setStep(1), 700),
      window.setTimeout(() => setStep(2), 1500),
      window.setTimeout(() => setStep(3), 2300),
      window.setTimeout(() => {
        setStep(4)
        setRunning(false)
        setResult(match)
        upsertInvoice(match)
      }, 3200),
    ]
  }

  function onFile(file: File | undefined) {
    if (!file) return
    run(pickKind(file.name), file.name)
  }

  useEffect(() => () => clearTimers(), [])

  function exportMonthly(kind: 'pdf' | 'excel') {
    if (kind === 'excel') {
      const csv = [
        'رقم,مورد,صنف,كمية,سعر,حالة',
        ...invoices.map((inv) =>
          [
            inv.invoiceNo,
            inv.vendor,
            inv.item,
            inv.invoiceQty,
            inv.invoicePrice,
            isBlocked(inv.kind) ? 'موقوفة' : inv.kind === 'icv' ? 'تنبيه ICV' : 'معتمدة',
          ].join(','),
        ),
      ].join('\n')
      const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'guardian-monthly.csv'
      a.click()
      URL.revokeObjectURL(url)
      return
    }

    exportAccountantReport(invoices, tolerance)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-alert">محطة الفحص</p>
          <h2 className="siraj-h1 mt-1">فحص فواتير الحديد والإسمنت</h2>
          <p className="mt-2 max-w-2xl text-muted">
            مسار أفقي RTL بأربع خطوات وختم عند كل اعتماد — مع سجل انحراف الأسعار وحد تحمّل قابل للتعديل.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => exportMonthly('pdf')}
            className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 text-sm"
          >
            <Download size={14} /> PDF للمحاسب
          </button>
          <button
            type="button"
            onClick={() => exportMonthly('excel')}
            className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 text-sm"
          >
            <FileSpreadsheet size={14} /> Excel
          </button>
        </div>
      </div>

      {blocked.length ? (
        <div className="border-2 border-alert bg-alert-soft px-5 py-4 text-alert siraj-cut">
          <p className="flex items-center gap-2 text-lg font-bold">
            <ShieldAlert /> كشف أحمر: {blocked.length} فاتورة موقوفة
          </p>
        </div>
      ) : null}

      {icvAlerts.length ? (
        <div className="border-2 border-gold bg-gold-100 px-5 py-4 text-gold siraj-cut">
          <p className="flex items-center gap-2 font-bold">
            <ShieldAlert /> تنبيه ICV: {icvAlerts.length} مورد
          </p>
        </div>
      ) : null}

      {/* Horizontal inspection station */}
      <Card className="p-5">
        <p className="siraj-caption mb-4">مسار الفحص</p>
        <ol className="flex flex-row-reverse flex-wrap items-center justify-center gap-2 sm:gap-0">
          {steps.map((label, index) => {
            const done = step > index
            const current = running && step === index
            return (
              <li key={label} className="flex items-center gap-2">
                <div
                  className={`flex min-w-[7.5rem] flex-col items-center gap-2 border px-3 py-3 text-center text-xs ${
                    done
                      ? 'border-forest bg-ok-soft text-forest'
                      : current
                        ? 'border-forest bg-paper text-forest'
                        : 'border-line text-muted'
                  }`}
                >
                  {current ? (
                    <LoaderCircle size={20} className="animate-spin" />
                  ) : done ? (
                    <Stamp size={20} className="siraj-stamp" />
                  ) : (
                    <span className="grid size-7 place-items-center rounded-full bg-sand-100 font-bold">
                      {index + 1}
                    </span>
                  )}
                  <span className="font-medium leading-5">{label}</span>
                </div>
                {index < steps.length - 1 ? (
                  <span className="hidden text-line sm:inline" aria-hidden>
                    ──
                  </span>
                ) : null}
              </li>
            )
          })}
        </ol>
        {fileName ? <p className="mt-4 text-center text-xs text-muted">الملف: {fileName}</p> : null}
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-line bg-sand-100/60 px-6 py-10 text-center">
            <FileUp className="text-forest" />
            <p className="mt-3 font-semibold">ارفع فاتورة PDF</p>
            <input
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(event) => onFile(event.target.files?.[0])}
            />
          </label>
          <div className="mt-3 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <button
                key={sample.key}
                type="button"
                onClick={() => run(sample.key, sample.file.split('/').pop() ?? 'sample.pdf')}
                className={`border px-3 py-2 text-sm ${sampleClass(sample.tone)}`}
              >
                {sample.label}
              </button>
            ))}
          </div>
        </Card>

        <Card className="space-y-5 p-6">
          <div>
            <h3 className="font-bold">حد التحمّل (Tolerance)</h3>
            <p className="mt-1 text-sm text-muted">
              زيادة السعر المسموحة قبل التحويل لأحمر: <strong className="siraj-money">{tolerance}%</strong>
            </p>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={tolerance}
              onChange={(e) => setTolerance(Number(e.target.value))}
              className="mt-3 w-full accent-forest"
            />
          </div>
          <div>
            <h3 className="font-bold">سجل انحراف الأسعار</h3>
            <p className="mt-1 text-xs text-muted">حديد (أخضر) · إسمنت (ذهبي) — شهرياً</p>
            <div className="mt-3 flex flex-wrap items-end gap-6">
              <div>
                <p className="mb-1 text-xs text-forest">حديد</p>
                <Sparkline values={priceDrift.map((p) => p.steel)} width={180} color="#16694E" />
              </div>
              <div>
                <p className="mb-1 text-xs text-gold">إسمنت</p>
                <Sparkline values={priceDrift.map((p) => p.cement)} width={180} color="#B8862E" />
              </div>
            </div>
            <div className="mt-2 flex justify-between text-[10px] text-muted">
              {priceDrift.map((p) => (
                <span key={p.month}>{p.month}</span>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {result ? <MatchCard match={result} overTolerance={driftOverTolerance(result, tolerance)} /> : null}

      {invoices.length ? (
        <div className="grid gap-3">
          <h3 className="font-bold">سجل فواتير المواد الخام</h3>
          {invoices.map((invoice) => {
            const blockedItem = isBlocked(invoice.kind)
            const icvItem = invoice.kind === 'icv'
            const over = driftOverTolerance(invoice, tolerance)
            return (
              <Card
                key={invoice.invoiceNo}
                cut
                className={`p-4 ${
                  blockedItem || over
                    ? 'border-alert bg-alert-soft'
                    : icvItem
                      ? 'border-gold bg-gold-100'
                      : 'border-forest/25 bg-ok-soft'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`font-semibold ${
                      blockedItem || over ? 'text-alert' : icvItem ? 'text-gold' : 'text-ok'
                    }`}
                  >
                    <span className="font-latin">{invoice.invoiceNo}</span> — {invoice.item}
                  </p>
                  <span className="text-xs font-bold">
                    {blockedItem || over
                      ? 'خطأ أحمر — أوقف الصرف'
                      : icvItem
                        ? 'تنبيه مدير — ICV'
                        : 'مطابقة خضراء'}
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">{invoice.note}</p>
              </Card>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function MatchCard({ match, overTolerance }: { match: InvoiceMatch; overTolerance: boolean }) {
  const blockedItem = isBlocked(match.kind) || overTolerance
  const icvItem = match.kind === 'icv'
  const kindLabel: Record<MatchKind, string> = {
    ok: 'مطابقة مكتملة',
    price: 'زيادة في السعر',
    qty: 'نقص في الكمية',
    icv: 'شهادة ICV منتهية',
  }
  const banner = blockedItem ? 'bg-alert text-paper' : icvItem ? 'bg-gold text-paper' : 'bg-ok text-paper'
  const border = blockedItem
    ? 'border-2 border-alert'
    : icvItem
      ? 'border-2 border-gold'
      : 'border-2 border-ok'
  const title = blockedItem ? 'إيقاف الصرف فوراً' : icvItem ? 'تنبيه للمدير' : 'اعتماد الصرف'
  const cell = (bad: boolean) => (bad ? 'bg-alert text-paper font-bold' : '')

  return (
    <Card cut className={`overflow-hidden siraj-stamp ${border}`}>
      <div className={`px-6 py-4 ${banner}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {blockedItem || icvItem ? <ShieldAlert /> : <ShieldCheck />}
            <h3 className="text-xl font-bold">
              {title} — {kindLabel[match.kind]}
            </h3>
          </div>
          <span className="font-latin text-sm text-paper/80">{match.invoiceNo}</span>
        </div>
        <p className="mt-2 text-sm text-paper/95">{match.note}</p>
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-muted">
              <th className="py-2 text-right font-medium">المصدر</th>
              <th className="py-2 text-right font-medium">الرقم</th>
              <th className="py-2 text-right font-medium">الصنف</th>
              <th className="siraj-money py-2 font-medium">الكمية</th>
              <th className="siraj-money py-2 font-medium">سعر الوحدة</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-line/80">
              <td className="py-3">الفاتورة</td>
              <td className="font-latin">{match.invoiceNo}</td>
              <td>
                {match.vendor}
                <span className="mt-0.5 block text-xs text-muted">{match.item}</span>
              </td>
              <td className={`siraj-money ${cell(match.kind === 'qty')}`}>{match.invoiceQty}</td>
              <td className={`siraj-money ${cell(match.kind === 'price')}`}>{omr(match.invoicePrice)}</td>
            </tr>
            <tr className="border-t border-line/80">
              <td className="py-3">أمر الشراء</td>
              <td className="font-latin">{match.poNo}</td>
              <td>—</td>
              <td className="siraj-money">{match.poQty}</td>
              <td className="siraj-money">{omr(match.poPrice)}</td>
            </tr>
            <tr className="border-t border-line/80">
              <td className="py-3">إيصال المستودع</td>
              <td className="font-latin">{match.grnNo}</td>
              <td>—</td>
              <td className={`siraj-money ${cell(match.kind === 'qty')}`}>{match.grnQty}</td>
              <td className="siraj-money">—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  )
}
