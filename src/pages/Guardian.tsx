import { useEffect, useRef, useState } from 'react'
import { Download, FileUp, LoaderCircle, ShieldAlert, ShieldCheck } from 'lucide-react'
import { demoMatches } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { omr } from '../lib/format'
import { Card } from '../components/Layout'
import type { InvoiceMatch, MatchKind } from '../types'

const samples: {
  key: keyof typeof demoMatches
  label: string
  file: string
  tone: 'ok' | 'alert' | 'gold'
}[] = [
  {
    key: 'cement',
    label: 'فاتورة 1 — مطابقة تامة',
    file: '/invoices/INV-SEED-01-cement-ok.pdf',
    tone: 'ok',
  },
  {
    key: 'steel',
    label: 'فاتورة 2 — حديد +5 ر.ع',
    file: '/invoices/INV-SEED-02-steel-plus5.pdf',
    tone: 'alert',
  },
  {
    key: 'icv',
    label: 'فاتورة 3 — ICV منتهية',
    file: '/invoices/INV-SEED-03-icv-expired.pdf',
    tone: 'gold',
  },
]

const steps = ['قراءة الفاتورة', 'مطابقة أمر الشراء', 'مطابقة إيصال المستودع', 'فحص شهادة ICV']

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
  if (tone === 'ok') return 'border-ok/40 bg-ok/5 text-ok hover:bg-ok/10'
  if (tone === 'gold') return 'border-gold/40 bg-gold/5 text-gold hover:bg-gold/10'
  return 'border-alert/40 bg-alert/5 text-alert hover:bg-alert/10'
}

export function Guardian() {
  const { invoices, upsertInvoice } = useSkillsData()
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

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-alert">تبويب الحارس المالي</p>
        <h2 className="mt-1 text-3xl font-bold">فحص فواتير الحديد والإسمنت</h2>
        <p className="mt-2 max-w-2xl text-muted">
          ثلاث فواتير تجريبية جاهزة للاجتماع: مطابقة خضراء، زيادة سعر الحديد حمراء، وشهادة ICV
          منتهية بتنبيه ذهبي للمدير.
        </p>
      </div>

      {blocked.length ? (
        <div className="rounded-2xl border-2 border-alert bg-alert px-5 py-4 text-white">
          <p className="flex items-center gap-2 text-lg font-bold">
            <ShieldAlert />
            كشف أحمر: {blocked.length} فاتورة موقوفة
          </p>
          <p className="mt-1 text-sm text-white/85">
            لا تعتمد الصرف حتى تُصحَّح الكمية أو السعر مقابل أمر الشراء وإيصال المستودع.
          </p>
        </div>
      ) : null}

      {icvAlerts.length ? (
        <div className="rounded-2xl border-2 border-gold bg-gold px-5 py-4 text-white">
          <p className="flex items-center gap-2 text-lg font-bold">
            <ShieldAlert />
            تنبيه للمدير: {icvAlerts.length} مورد شهادته ICV منتهية
          </p>
          <p className="mt-1 text-sm text-white/85">
            السعر والكمية قد يكونان مطابقين، لكن الشهادة لا تُحتسب في نسبة القيمة المحلية.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        <Card className="p-6">
          <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-line bg-sand/40 px-6 py-12 text-center">
            <FileUp className="text-forest" />
            <p className="mt-3 font-semibold">ارفع فاتورة PDF</p>
            <p className="mt-1 text-sm text-muted">إسمنت مطابق، حديد +5، أو ICV منتهية</p>
            <input
              type="file"
              accept="application/pdf"
              className="sr-only"
              onChange={(event) => onFile(event.target.files?.[0])}
            />
          </label>
          <p className="mt-4 text-sm text-muted">أو افحص نموذجاً جاهزاً:</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {samples.map((sample) => (
              <div key={sample.key} className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => run(sample.key, sample.file.split('/').pop() ?? `${sample.label}.pdf`)}
                  className={`rounded-xl border px-3 py-2 text-sm ${sampleClass(sample.tone)}`}
                >
                  {sample.label}
                </button>
                <a
                  href={sample.file}
                  download
                  className="rounded-xl border border-line p-2 text-muted hover:bg-sand"
                  title="تنزيل PDF"
                >
                  <Download size={14} />
                </a>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-bold">المطابقة الثلاثية + شهادة ICV</h3>
          <ol className="mt-4 space-y-3">
            {steps.map((label, index) => {
              const done = step > index
              const current = running && step === index
              return (
                <li key={label} className="flex items-center gap-3 text-sm">
                  {current ? (
                    <LoaderCircle size={16} className="animate-spin text-forest" />
                  ) : (
                    <span
                      className={`grid size-6 place-items-center rounded-full text-xs font-bold ${
                        done ? 'bg-forest text-paper' : 'bg-line text-muted'
                      }`}
                    >
                      {index + 1}
                    </span>
                  )}
                  <span className={done || current ? 'font-medium' : 'text-muted'}>{label}</span>
                </li>
              )
            })}
          </ol>
          {fileName ? <p className="mt-5 text-xs text-muted">الملف: {fileName}</p> : null}
        </Card>
      </div>

      {result ? <MatchCard match={result} /> : null}

      {invoices.length ? (
        <div className="grid gap-3">
          <h3 className="font-bold">سجل فواتير المواد الخام</h3>
          {invoices.map((invoice) => {
            const blockedItem = isBlocked(invoice.kind)
            const icvItem = invoice.kind === 'icv'
            return (
              <Card
                key={invoice.invoiceNo}
                className={`p-4 ${
                  blockedItem
                    ? 'border-alert bg-alert/5'
                    : icvItem
                      ? 'border-gold bg-gold/5'
                      : 'border-ok/30'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`font-semibold ${
                      blockedItem ? 'text-alert' : icvItem ? 'text-gold' : 'text-ok'
                    }`}
                  >
                    {invoice.invoiceNo} — {invoice.item}
                  </p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      blockedItem
                        ? 'bg-alert text-white'
                        : icvItem
                          ? 'bg-gold text-white'
                          : 'bg-ok text-white'
                    }`}
                  >
                    {blockedItem
                      ? 'خطأ أحمر — أوقف الصرف'
                      : icvItem
                        ? 'تنبيه مدير — ICV منتهية'
                        : 'مطابقة خضراء'}
                  </span>
                </div>
                <p
                  className={`mt-1 text-sm ${
                    blockedItem ? 'text-alert' : icvItem ? 'text-gold' : 'text-muted'
                  }`}
                >
                  {invoice.note}
                </p>
                {invoice.pdfUrl ? (
                  <a
                    href={invoice.pdfUrl}
                    download
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-forest"
                  >
                    <Download size={12} />
                    تنزيل PDF
                  </a>
                ) : null}
              </Card>
            )
          })}
        </div>
      ) : null}
    </div>
  )
}

function MatchCard({ match }: { match: InvoiceMatch }) {
  const blockedItem = isBlocked(match.kind)
  const icvItem = match.kind === 'icv'
  const kindLabel: Record<MatchKind, string> = {
    ok: 'مطابقة مكتملة',
    price: 'زيادة في السعر',
    qty: 'نقص في الكمية',
    icv: 'شهادة ICV منتهية',
  }
  const banner = blockedItem ? 'bg-alert text-white' : icvItem ? 'bg-gold text-white' : 'bg-ok text-white'
  const border = blockedItem ? 'border-2 border-alert' : icvItem ? 'border-2 border-gold' : 'border-ok'
  const title = blockedItem
    ? 'إيقاف الصرف فوراً'
    : icvItem
      ? 'تنبيه للمدير'
      : 'اعتماد الصرف'
  const cell = (bad: boolean) => (bad ? 'bg-alert text-white font-bold' : '')

  return (
    <Card className={`overflow-hidden ${border}`}>
      <div className={`px-6 py-4 ${banner}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {blockedItem || icvItem ? <ShieldAlert /> : <ShieldCheck />}
            <h3 className="text-xl font-bold">
              {title} — {kindLabel[match.kind]}
            </h3>
          </div>
          <span className="text-sm text-white/80">{match.invoiceNo}</span>
        </div>
        <p className="mt-2 text-sm text-white/95">{match.note}</p>
        {match.pdfUrl ? (
          <a href={match.pdfUrl} download className="mt-3 inline-flex items-center gap-1 text-sm underline">
            <Download size={14} />
            تنزيل الفاتورة PDF
          </a>
        ) : null}
      </div>
      <div className="overflow-x-auto p-4">
        <table className="w-full min-w-[520px] text-sm">
          <thead>
            <tr className="text-muted">
              <th className="py-2 text-right font-medium">المصدر</th>
              <th className="py-2 text-right font-medium">الرقم</th>
              <th className="py-2 text-right font-medium">الصنف</th>
              <th className="py-2 text-right font-medium">الكمية</th>
              <th className="py-2 text-right font-medium">سعر الوحدة</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-line/80">
              <td className="py-3">الفاتورة</td>
              <td>{match.invoiceNo}</td>
              <td>
                {match.vendor}
                <span className="mt-0.5 block text-xs text-muted">{match.item}</span>
              </td>
              <td className={cell(match.kind === 'qty')}>{match.invoiceQty}</td>
              <td className={cell(match.kind === 'price')}>{omr(match.invoicePrice)}</td>
            </tr>
            <tr className="border-t border-line/80">
              <td className="py-3">أمر الشراء</td>
              <td>{match.poNo}</td>
              <td>—</td>
              <td>{match.poQty}</td>
              <td>{omr(match.poPrice)}</td>
            </tr>
            <tr className="border-t border-line/80">
              <td className="py-3">إيصال المستودع</td>
              <td>{match.grnNo}</td>
              <td>—</td>
              <td className={cell(match.kind === 'qty')}>{match.grnQty}</td>
              <td>—</td>
            </tr>
          </tbody>
        </table>
      </div>
    </Card>
  )
}
