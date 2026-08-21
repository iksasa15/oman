import { Link } from 'react-router-dom'
import { ArrowLeft, Bell, ShieldAlert } from 'lucide-react'
import { company } from '../data'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { Card, Stat } from '../components/Layout'
import { IcvGauge } from '../components/IcvGauge'
import { WhatsAppPreview } from '../components/WhatsAppPreview'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'

export function Dashboard() {
  const { tenders, invoices, icv } = useSkillsData()
  const fits = tenders.filter(isFit)
  const blocked = invoices.filter((item) => item.kind === 'price' || item.kind === 'qty')
  const icvAlerts = invoices.filter((item) => item.kind === 'icv')
  const today = new Date().toISOString().slice(0, 10)
  const upcoming = fits.filter((tender) => tender.deadline >= today)
  const nearest = [...(upcoming.length ? upcoming : fits)].sort((a, b) =>
    a.deadline.localeCompare(b.deadline),
  )[0]

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-forest">لوحة العميل — Skills للمقاولات</p>
          <h2 className="mt-1 text-3xl font-bold">غرفة عمليات مجـان AI</h2>
          <p className="mt-2 max-w-2xl text-muted">
            فرص، حماية للصرف، ونسبة ICV في شاشة واحدة. البيانات محلية داخل المتصفح بدون قاعدة بيانات.
          </p>
        </div>
        <span className="rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest">
          ● يعمل بدون قاعدة بيانات
        </span>
      </div>

      {blocked.length ? (
        <Link
          to="/guardian"
          className="flex items-center justify-between gap-3 rounded-2xl border border-alert bg-alert px-5 py-4 text-white"
        >
          <span className="flex items-center gap-2 font-bold">
            <ShieldAlert size={18} />
            إيقاف صرف: {blocked.length} فاتورة مواد فيها زيادة سعر أو نقص كمية
          </span>
          <span className="text-sm underline">افتح الحارس المالي</span>
        </Link>
      ) : null}

      {icvAlerts.length ? (
        <Link
          to="/icv"
          className="flex items-center justify-between gap-3 rounded-2xl border border-gold bg-gold px-5 py-4 text-white"
        >
          <span className="flex items-center gap-2 font-bold">
            <ShieldAlert size={18} />
            تنبيه للمدير: شهادة ICV منتهية لدى {icvAlerts.length} مورد
          </span>
          <span className="text-sm underline">افتح خبير ICV</span>
        </Link>
      ) : null}

      <div className="grid gap-4 xl:grid-cols-[220px_1fr_1fr]">
        <Card className="grid place-items-center p-5">
          <IcvGauge percent={icv.percent} target={company.icvTarget} size={200} />
        </Card>
        <Stat
          label="مناقصات مناسبة اليوم"
          value={String(fits.length)}
          hint={`من ${tenders.length} فرصة مكتشفة`}
          tone="ok"
        />
        <Stat
          label="فواتير موقوفة"
          value={String(blocked.length)}
          hint="حديد / إسمنت — كشف أحمر"
          tone={blocked.length ? 'alert' : 'ok'}
        />
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-6">
          <div className="mb-4 flex items-center gap-2">
            <Bell size={18} className="text-forest" />
            <h3 className="font-bold">أقرب فرصة حيّة</h3>
          </div>
          {nearest ? (
            <>
              <p className="text-lg font-semibold">{nearest.title}</p>
              <p className="mt-1 text-sm text-muted">
                {nearest.authority} · {nearest.city} · {omr(nearest.valueOmr)}
              </p>
              <p className="mt-3 text-sm">
                آخر موعد {formatDate(nearest.deadline)} — متبقٍ {daysLeft(nearest.deadline)} يوماً
              </p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                {nearest.summary.slice(0, 3).map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>
              <div className="mt-5 space-y-3">
                <SendWhatsAppButton tender={nearest} />
                <Link
                  to={`/tenders/${nearest.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-forest"
                >
                  ملخص كراسة الشروط
                  <ArrowLeft size={16} />
                </Link>
              </div>
            </>
          ) : null}
        </Card>
        {nearest ? (
          <div>
            <p className="mb-3 text-sm font-semibold">معاينة رسالة المدير</p>
            <WhatsAppPreview tender={nearest} />
          </div>
        ) : null}
      </div>
    </div>
  )
}
