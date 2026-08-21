import { useState } from 'react'
import { FileBadge2, TrendingUp } from 'lucide-react'
import { company, isIcvExpired } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { omr } from '../lib/format'
import { Card, Stat } from '../components/Layout'
import { IcvGauge } from '../components/IcvGauge'
import type { Supplier } from '../types'

const recommendations = [
  {
    title: 'جدّد شهادة مسقط ستيل أو أوقف الشراء منها',
    detail:
      'شهادة ICV-OM-1188 انتهت في 31 ديسمبر 2025. المشتريات الحالية منها لا تُحتسب في نسبة Skills.',
    lift: 'عاجل',
  },
  {
    title: 'حوّل شراء الحديد إلى حديد عُمان',
    detail:
      'الحديد حالياً من مستورد (ICV 12٪). الشراء المحلي المعتمد يرفع نسبة الشركة حوالي 4.2 نقطة.',
    lift: '+4.2٪',
  },
  {
    title: 'أبقِ الركام من مؤسسة عمانية صغيرة',
    detail:
      'ظفار للحصى والرمال مؤسسة صغيرة معتمدة — كل ريال هنا يضاعف أثر القيمة المحلية.',
    lift: 'حافظ',
  },
  {
    title: 'بدّل مقاول التكييف بمقاول باطن محلي',
    detail:
      'جلف كول غير معتمد. البحث عن باطن عماني بشهادة ICV يغلق فجوة الهدف التنافسي.',
    lift: '+2.8٪',
  },
]

export function ICV() {
  const { suppliers, icv } = useSkillsData()
  const [open, setOpen] = useState<Supplier | null>(null)
  const gap = Math.max(0, Math.round((company.icvTarget - icv.percent) * 10) / 10)
  const expired = suppliers.filter((supplier) => isIcvExpired(supplier))

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">تبويب القيمة المحلية</p>
        <h2 className="mt-1 text-3xl font-bold">عداد ICV لشركة Skills</h2>
        <p className="mt-2 max-w-2xl text-muted">
          النسبة الحالية تُحسب تلقائياً من شهادات الموردين ومقاولي الباطن. العداد الدائري
          هو المرجع السريع قبل تقديم أي مناقصة.
        </p>
      </div>

      {expired.length ? (
        <div className="rounded-2xl border-2 border-gold bg-gold px-5 py-4 text-white">
          <p className="text-lg font-bold">تنبيه للمدير: شهادات ICV منتهية</p>
          <p className="mt-1 text-sm text-white/90">
            {expired.map((item) => item.name).join('، ')} — لا تُحتسب في نسبة الشركة حتى التجديد.
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
        <Card className="grid place-items-center p-6">
          <IcvGauge percent={icv.percent} target={company.icvTarget} size={240} />
          <p className="mt-2 text-center text-sm text-muted">
            {gap === 0 ? 'النسبة بلغت الهدف التنافسي' : `تنقصكم ${gap} نقطة للوصول إلى ${company.icvTarget}%`}
          </p>
        </Card>
        <div className="grid gap-4 sm:grid-cols-3">
          <Stat label="نسبة Skills الحالية" value={`${icv.percent}%`} tone="gold" />
          <Stat
            label="الهدف التنافسي"
            value={`${company.icvTarget}%`}
            hint="حد أدنى للفوز في عدة مناقصات"
          />
          <Stat
            label="الفجوة"
            value={`${gap}%`}
            hint={`مشتريات ${omr(icv.total)}`}
            tone={gap === 0 ? 'ok' : 'alert'}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-line px-5 py-4">
            <h3 className="font-bold">الموردون ومقاولو الباطن</h3>
            <p className="text-sm text-muted">اضغط الشهادة ليقرأها الخبير</p>
          </div>
          <div className="divide-y divide-line">
            {suppliers.map((supplier) => (
              <button
                key={supplier.id}
                type="button"
                onClick={() => setOpen(supplier)}
                className="flex w-full items-start justify-between gap-3 px-5 py-4 text-right hover:bg-sand/50"
              >
                <div>
                  <p className="font-semibold">{supplier.name}</p>
                  <p className="text-sm text-muted">
                    {supplier.type} · {supplier.category} · {supplier.city}
                  </p>
                  {supplier.spendOmr ? (
                    <p className="mt-1 text-xs text-muted">إنفاق حالي: {omr(supplier.spendOmr)}</p>
                  ) : (
                    <p className="mt-1 text-xs text-ok">مرشّح للتحويل إليه</p>
                  )}
                </div>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                    isIcvExpired(supplier)
                      ? 'bg-gold/15 text-gold'
                      : supplier.icvCertified
                        ? 'bg-forest/10 text-forest'
                        : 'bg-alert/10 text-alert'
                  }`}
                >
                  {isIcvExpired(supplier) ? 'شهادة منتهية' : `ICV ${supplier.icvScore}%`}
                </span>
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <TrendingUp size={18} className="text-forest" />
              <h3 className="font-bold">توجيه الإدارة</h3>
            </div>
            <ul className="space-y-4">
              {recommendations.map((item) => (
                <li key={item.title} className="rounded-xl border border-line p-3">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold">{item.title}</p>
                    <span className="text-sm font-bold text-ok">{item.lift}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{item.detail}</p>
                </li>
              ))}
            </ul>
          </Card>

          {open ? (
            <Card className="p-5">
              <div className="mb-2 flex items-center gap-2">
                <FileBadge2 size={18} className="text-gold" />
                <h3 className="font-bold">قراءة الشهادة</h3>
              </div>
              <p className="font-semibold">{open.name}</p>
              <p className="text-sm text-muted">رقم الشهادة: {open.certificateId}</p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>محلي: {open.local ? 'نعم' : 'لا — استيراد'}</li>
                <li>مؤسسة صغيرة أو متوسطة: {open.sme ? 'نعم' : 'لا'}</li>
                <li>قوة عمل عمانية: {open.omanWorkforce}%</li>
                <li>
                  اعتماد ICV:{' '}
                  {isIcvExpired(open) ? 'منتهية — لا تُحتسب' : open.icvCertified ? 'ساري' : 'غير معتمد'}
                </li>
                {open.icvExpiresOn ? <li>تاريخ الانتهاء: {open.icvExpiresOn}</li> : null}
              </ul>
            </Card>
          ) : null}
        </div>
      </div>
    </div>
  )
}
