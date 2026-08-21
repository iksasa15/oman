import { Link, useParams } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { Card } from '../components/Layout'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'
import { WhatsAppPreview } from '../components/WhatsAppPreview'

export function TenderDetail() {
  const { id } = useParams()
  const { tenders } = useSkillsData()
  const tender = tenders.find((item) => item.id === id)

  if (!tender) {
    return (
      <p>
        المناقصة غير موجودة. <Link to="/tenders">العودة</Link>
      </p>
    )
  }

  const fit = isFit(tender)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to="/tenders" className="inline-flex items-center gap-2 text-sm text-muted">
        <ArrowRight size={16} />
        كل المناقصات
      </Link>

      <div>
        <p className="text-sm text-forest">{tender.id}</p>
        <h2 className="mt-1 text-3xl font-bold">{tender.title}</h2>
        <p className="mt-2 text-muted">
          {tender.authority} · {tender.city} · {tender.platform}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-muted">القيمة التقديرية</p>
          <p className="mt-1 font-bold">{omr(tender.valueOmr)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">آخر موعد</p>
          <p className="mt-1 font-bold">{tender.deadline ? formatDate(tender.deadline) : '—'}</p>
          {tender.deadline ? (
            <p className="text-xs text-muted">
              {daysLeft(tender.deadline) < 0
                ? 'أُغلق تقديم العطاء'
                : `${daysLeft(tender.deadline)} يوماً`}
            </p>
          ) : null}
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">التصنيف المطلوب</p>
          <p className="mt-1 font-bold">
            درجة {tender.gradeMin}–{tender.gradeMax}
          </p>
          <p className={`text-xs ${fit ? 'text-ok' : 'text-alert'}`}>
            {fit ? 'مطابق لـ Skills' : 'غير مطابق'}
          </p>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <Card className="p-6">
          <h3 className="font-bold">ملخص كراسة الشروط</h3>
          <ul className="mt-3 space-y-2 text-sm leading-7">
            {tender.summary.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>
          <h3 className="mt-6 font-bold">الشروط الحاكمة</h3>
          <ul className="mt-3 space-y-2 text-sm leading-7">
            {tender.conditions.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>
          {tender.icvRequired ? (
            <p className="mt-5 rounded-xl bg-gold/10 px-4 py-3 text-sm text-gold">
              هذه المناقصة تطلب ICV لا يقل عن {tender.icvRequired}٪.
            </p>
          ) : null}
          {(tender.requiredMaterials ?? []).length ? (
            <>
              <h3 className="mt-6 font-bold">المواد المطلوبة</h3>
              <ul className="mt-3 space-y-2 text-sm leading-7">
                {tender.requiredMaterials?.map((item) => (
                  <li key={item.name}>
                    • {item.name}
                    {item.qty ? ` — ${item.qty}` : ''} {item.unit ?? ''}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
          {tender.sourceText ? (
            <>
              <h3 className="mt-6 font-bold">النص العام من إسناد</h3>
              <pre className="mt-3 overflow-x-auto rounded-xl bg-sand/70 p-4 text-xs leading-6 whitespace-pre-wrap">
                {tender.sourceText}
              </pre>
            </>
          ) : null}
        </Card>
        {fit ? (
          <div className="space-y-4">
            <WhatsAppPreview tender={tender} />
            <SendWhatsAppButton tender={tender} />
          </div>
        ) : (
          <p className="text-sm text-muted">لن يُرسل واتساب لأن المناقصة خارج درجة التصنيف.</p>
        )}
      </div>
    </div>
  )
}
