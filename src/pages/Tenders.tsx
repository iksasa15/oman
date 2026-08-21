import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Crosshair, LoaderCircle } from 'lucide-react'
import { platforms } from '../data'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { whatsappAlert } from '../lib/whatsapp'
import { Card } from '../components/Layout'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'

const statusLabel = {
  new: 'جديدة',
  fit: 'مناسبة للدرجة',
  unfit: 'خارج التصنيف',
  sent: 'أُرسل واتساب',
}

export function Tenders() {
  const { tenders } = useSkillsData()
  const [scanning, setScanning] = useState(false)
  const [scannedAt, setScannedAt] = useState('اليوم 06:00')
  const [onlyFit, setOnlyFit] = useState(false)

  const rows = useMemo(
    () => tenders.filter((tender) => (onlyFit ? isFit(tender) : true)),
    [onlyFit, tenders],
  )

  function scan() {
    setScanning(true)
    window.setTimeout(() => {
      setScanning(false)
      setScannedAt(
        new Intl.DateTimeFormat('ar-OM', {
          hour: '2-digit',
          minute: '2-digit',
        }).format(new Date()),
      )
    }, 1600)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-forest">تبويب المناقصات</p>
          <h2 className="mt-1 text-3xl font-bold">الفرص الحية المكتشفة</h2>
          <p className="mt-2 max-w-2xl text-muted">
            كل فرصة من إسناد: بناء، طرق، وتوريد. المناسبة لدرجة Skills تُلخَّص ويُجهَّز واتساب
            للمدير، والخارجة عن التصنيف تُستبعد تلقائياً.
          </p>
        </div>
        <button
          type="button"
          onClick={scan}
          disabled={scanning}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-paper disabled:opacity-60"
        >
          {scanning ? <LoaderCircle size={16} className="animate-spin" /> : <Crosshair size={16} />}
          {scanning ? 'جاري المسح…' : 'مسح المنصات الآن'}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {platforms.map((platform) => (
          <Card key={platform} className="px-4 py-3 text-sm">
            <div className="flex items-center justify-between">
              <p className="text-muted">منصة</p>
              <span className="size-2 rounded-full bg-ok" />
            </div>
            <p className="font-semibold">{platform}</p>
            <p className="mt-1 text-xs text-ok">
              {tenders.length} فرصة · آخر مسح {scannedAt}
            </p>
          </Card>
        ))}
      </div>

      <div className="flex items-center justify-between gap-3">
        <h3 className="font-bold">الفرص المعروضة</h3>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={onlyFit}
            onChange={(event) => setOnlyFit(event.target.checked)}
            className="size-4 accent-forest"
          />
          المناسبة لدرجة Skills فقط
        </label>
      </div>

      <div className="grid gap-4">
        {rows.map((tender) => {
          const fit = isFit(tender)
          const remaining = tender.deadline ? daysLeft(tender.deadline) : null
          const urgent = remaining !== null && remaining >= 0 && remaining <= 10

          return (
            <Card key={tender.id} className="overflow-hidden">
              <div className="grid gap-0 lg:grid-cols-[1.4fr_0.8fr]">
                <div className="p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs text-muted">
                        {tender.id} · {tender.platform}
                      </p>
                      <h4 className="mt-1 text-lg font-bold">{tender.title}</h4>
                      <p className="mt-1 text-sm text-muted">
                        {tender.authority} — {tender.city}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        fit ? 'bg-forest/10 text-forest' : 'bg-line text-muted'
                      }`}
                    >
                      {fit ? statusLabel.fit : statusLabel.unfit}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-2 text-sm sm:grid-cols-2 xl:grid-cols-4">
                    <p>القيمة: {omr(tender.valueOmr)}</p>
                    <p>
                      الدرجة: {tender.gradeMin}–{tender.gradeMax}
                    </p>
                    <p>الإغلاق: {tender.deadline ? formatDate(tender.deadline) : '—'}</p>
                    <p className={urgent ? 'font-bold text-alert' : ''}>
                      {remaining !== null && remaining < 0
                        ? 'أُغلق تقديم العطاء'
                        : `متبقٍ: ${remaining ?? '—'} يوماً`}
                    </p>
                  </div>

                  <div className="mt-4 rounded-xl bg-sand/70 p-4">
                    <p className="text-xs font-semibold tracking-wide text-forest">
                      تلخيص كراسة الشروط
                    </p>
                    <ul className="mt-2 space-y-1 text-sm text-muted">
                      {tender.summary.slice(0, 3).map((line) => (
                        <li key={line}>• {line}</li>
                      ))}
                    </ul>
                    {tender.icvRequired ? (
                      <p className="mt-3 text-sm font-semibold text-gold">
                        ICV المستهدف في العرض: {tender.icvRequired}%
                      </p>
                    ) : null}
                    {(tender.requiredMaterials ?? []).length ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {tender.requiredMaterials?.map((item) => (
                          <span
                            key={item.name}
                            className="rounded-full bg-paper px-2.5 py-1 text-xs"
                          >
                            {item.name}
                            {item.qty ? ` ${item.qty}` : ''} {item.unit ?? ''}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <Link
                      to={`/tenders/${tender.id}`}
                      className="rounded-xl border border-line px-4 py-2 text-sm font-semibold hover:bg-sand"
                    >
                      الملخص الكامل
                    </Link>
                    {fit ? (
                      <SendWhatsAppButton tender={tender} />
                    ) : (
                      <span className="text-sm text-muted">لا يُرسل تنبيه — خارج التصنيف</span>
                    )}
                  </div>
                </div>
                <div className="border-t border-line bg-[#0b141a] p-4 lg:border-t-0 lg:border-r">
                  <p className="mb-2 text-xs text-white/50">رسالة واتساب للمدير</p>
                  <pre className="max-h-72 overflow-auto text-[11px] leading-5 whitespace-pre-wrap text-white/90">
                    {fit ? whatsappAlert(tender) : 'مستبعدة من التنبيه التلقائي.'}
                  </pre>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
