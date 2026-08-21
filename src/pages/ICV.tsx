import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { FileBadge2, Sparkles, Star } from 'lucide-react'
import { company, isIcvExpired } from '../data'
import { simulateSwap } from '../lib/icvSimulator'
import { useSkillsData } from '../lib/useSkillsData'
import { formatDate, omr } from '../lib/format'
import { Card, Stat } from '../components/Layout'
import { IcvGauge } from '../components/IcvGauge'
import { confidenceColor } from '../theme/tokens'
import type { Supplier } from '../types'

function MiniRing({ percent, size = 64 }: { percent: number; size?: number }) {
  const stroke = 8
  const r = (size - stroke * 2) / 2
  const c = 2 * Math.PI * r
  const dash = (Math.min(100, percent) / 100) * c
  const color = confidenceColor(percent, 100)
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#D8D3C6" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={`${dash} ${c}`}
        />
      </svg>
      <span className="absolute font-latin text-sm font-bold" style={{ color }}>
        {percent}
      </span>
    </div>
  )
}

const recommendations = [
  {
    title: 'جدّد شهادة مسقط ستيل أو أوقف الشراء منها',
    detail: 'شهادة ICV-OM-1188 انتهت في 31 ديسمبر 2025.',
    lift: 'عاجل',
  },
  {
    title: 'حوّل شراء الحديد إلى حديد عُمان',
    detail: 'الحديد حالياً من مستورد. الشراء المحلي يرفع النسبة.',
    lift: '+4.2٪',
  },
  {
    title: 'أبقِ الركام من مؤسسة عمانية صغيرة',
    detail: 'ظفار للحصى والرمال — أثر مضاعف للقيمة المحلية.',
    lift: 'حافظ',
  },
]

function daysUntil(date: string) {
  const a = new Date(date + 'T12:00:00')
  const b = new Date('2026-08-21T12:00:00')
  return Math.ceil((a.getTime() - b.getTime()) / 86400000)
}

export function ICV() {
  const { suppliers, icv } = useSkillsData()
  const [open, setOpen] = useState<Supplier | null>(null)
  const [fromId, setFromId] = useState('sup-importsteel')
  const [toId, setToId] = useState('sup-omansteel')
  const gap = Math.max(0, Math.round((company.icvTarget - icv.percent) * 10) / 10)
  const expired = suppliers.filter((supplier) => isIcvExpired(supplier))
  const simulated = useMemo(
    () => simulateSwap(fromId, toId, suppliers),
    [fromId, toId, suppliers],
  )
  const delta = Math.round((simulated.percent - icv.percent) * 10) / 10

  const certCalendar = suppliers
    .filter((s) => s.icvExpiresOn)
    .map((s) => ({
      ...s,
      left: daysUntil(s.icvExpiresOn!),
    }))
    .sort((a, b) => a.left - b.left)

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">تبويب القيمة المحلية المضافة (ICV)</p>
        <h2 className="siraj-h1 mt-1">مؤشر الثقة — القيمة المحلية المضافة</h2>
        <p className="mt-2 max-w-2xl text-muted">
          نسبة القيمة المحلية المضافة لشركة Skills تُحسب من شهادات الموردين ومقاولي الباطن.
          مؤشر متدرّج، محاكي «ماذا لو»، وتقويم انتهاء الشهادات. البيانات مشتركة مع{' '}
          <Link to="/suppliers" className="font-semibold text-forest underline">
            لوحة الموردين
          </Link>
          .
        </p>
      </div>

      {expired.length ? (
        <div className="border-2 border-gold bg-gold-100 px-5 py-4 text-gold siraj-cut">
          <p className="text-lg font-bold">تنبيه: شهادات منتهية</p>
          <p className="mt-1 text-sm">{expired.map((item) => item.name).join('، ')}</p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="grid place-items-center p-6">
          <IcvGauge percent={icv.percent} target={company.icvTarget} size={220} />
          <p className="mt-2 text-center text-sm text-muted">
            {gap === 0 ? 'بلغت الهدف' : `تنقصكم ${gap} نقطة للوصول إلى ${company.icvTarget}%`}
          </p>
        </Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="نسبة القيمة المحلية المضافة" value={`${icv.percent}%`} tone="gold" />
          <Stat label="الهدف التنافسي" value={`${company.icvTarget}%`} hint="ICV Target" />
          <Stat label="الفجوة" value={`${gap}%`} hint={`مشتريات ${omr(icv.total)}`} tone="alert" />
        </div>
      </div>

      {/* Simulator */}
      <Card className="p-6">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles size={18} className="text-gold" />
          <h3 className="font-bold">محاكي «ماذا لو» — القيمة المحلية المضافة</h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm">
            من مورد (أجنبي/ضعيف)
            <select
              value={fromId}
              onChange={(e) => setFromId(e.target.value)}
              className="mt-1 w-full border border-line bg-paper px-3 py-2"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            إلى مورد (محلي)
            <select
              value={toId}
              onChange={(e) => setToId(e.target.value)}
              className="mt-1 w-full border border-line bg-paper px-3 py-2"
            >
              {suppliers.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-6">
          <div className="text-center">
            <p className="text-xs text-muted">الحالي</p>
            <p className="text-2xl font-bold siraj-money">{icv.percent}%</p>
          </div>
          <span className="text-muted">←</span>
          <div className="text-center">
            <p className="text-xs text-muted">بعد التحويل</p>
            <p className="text-2xl font-bold text-forest siraj-money">{simulated.percent}%</p>
          </div>
          <p className={`text-sm font-bold ${delta >= 0 ? 'text-ok' : 'text-alert'}`}>
            {delta >= 0 ? '+' : ''}
            {delta} نقطة
          </p>
        </div>
      </Card>

      {/* Certificate expiry calendar */}
      <Card className="p-6">
        <h3 className="font-bold">تقويم انتهاء الشهادات</h3>
        <p className="mt-1 text-sm text-muted">تذكير 30 / 15 / 7 أيام</p>
        <ul className="mt-4 space-y-2">
          {certCalendar.map((s) => {
            const tone =
              s.left < 0 ? 'alert' : s.left <= 7 ? 'alert' : s.left <= 15 ? 'gold' : s.left <= 30 ? 'gold' : 'ok'
            const toneClass =
              tone === 'alert'
                ? 'border-alert/30 bg-alert-soft text-alert'
                : tone === 'gold'
                  ? 'border-gold/30 bg-gold-100 text-gold'
                  : 'border-forest/20 bg-ok-soft text-forest'
            return (
              <li
                key={s.id}
                className={`flex flex-wrap items-center justify-between gap-2 border px-4 py-3 text-sm ${toneClass}`}
              >
                <span className="font-medium">{s.name}</span>
                <span className="font-latin text-xs">{s.certificateId}</span>
                <span>
                  {s.left < 0
                    ? `منتهية منذ ${Math.abs(s.left)} يوماً`
                    : `متبقٍ ${s.left} يوماً · ${formatDate(s.icvExpiresOn!)}`}
                </span>
              </li>
            )
          })}
        </ul>
      </Card>

      {/* Certificate-style supplier cards */}
      <div>
        <h3 className="mb-3 font-bold">بطاقات الشهادات</h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {suppliers.map((s) => {
            const expiredS = isIcvExpired(s)
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setOpen(s)}
                className="border border-gold/40 bg-paper p-5 text-right shadow-[inset_0_0_0_1px_rgba(184,134,46,0.25)] transition hover:border-gold"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">{s.name}</p>
                    <p className="mt-1 text-xs text-muted">
                      {s.city} · {s.category} · {s.type}
                    </p>
                    <p className="mt-2 font-latin text-xs text-gold">{s.certificateId}</p>
                  </div>
                  <MiniRing percent={expiredS ? 0 : s.icvScore} />
                </div>
                {expiredS ? (
                  <p className="mt-3 text-xs font-semibold text-gold">شهادة منتهية — لا تُحتسب</p>
                ) : null}
                <div className="mt-3 flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star
                      key={n}
                      size={12}
                      className={n <= (s.rating ?? 3) ? 'text-gold' : 'text-line'}
                      fill={n <= (s.rating ?? 3) ? 'currentColor' : 'none'}
                    />
                  ))}
                </div>
              </button>
            )
          })}
        </div>
      </div>

      <div className="grid gap-3">
        {recommendations.map((rec) => (
          <Card key={rec.title} className="flex items-start gap-3 p-4">
            <FileBadge2 size={18} className="mt-0.5 shrink-0 text-gold" />
            <div>
              <p className="font-semibold">
                {rec.title}{' '}
                <span className="text-xs text-forest">{rec.lift}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{rec.detail}</p>
            </div>
          </Card>
        ))}
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-4" onClick={() => setOpen(null)}>
          <Card className="max-w-md p-6" cut>
            <div onClick={(e) => e.stopPropagation()}>
              <h3 className="text-xl font-bold">{open.name}</h3>
              <dl className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-muted">محلي</dt>
                  <dd>{open.local ? 'نعم' : 'لا'}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">درجة ICV</dt>
                  <dd className="siraj-money">{open.icvScore}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">قوى عاملة عمانية</dt>
                  <dd>{open.omanWorkforce}%</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-muted">إنفاق تقريبي</dt>
                  <dd className="siraj-money">{omr(open.spendOmr ?? 0)}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="mt-5 w-full bg-forest py-2 text-sm font-semibold text-paper"
              >
                إغلاق
              </button>
            </div>
          </Card>
        </div>
      ) : null}
    </div>
  )
}
