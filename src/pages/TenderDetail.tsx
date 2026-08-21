import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowRight, FileDown } from 'lucide-react'
import { bidDocuments } from '../data'
import { fitScore } from '../lib/fitScore'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { exportBidReport } from '../lib/pdfReport'
import { Badge, Card } from '../components/Layout'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'

type Tab = 'overview' | 'conditions' | 'materials' | 'docs'

export function TenderDetail() {
  const { id } = useParams()
  const { tenders, getDocChecks, setDocCheck } = useSkillsData()
  const tender = tenders.find((item) => item.id === id)
  const [tab, setTab] = useState<Tab>('overview')

  if (!tender) {
    return (
      <p>
        المناقصة غير موجودة. <Link to="/tenders">العودة</Link>
      </p>
    )
  }

  const fit = isFit(tender)
  const left = tender.deadline ? daysLeft(tender.deadline) : null
  const score = fitScore(tender)
  const checks = getDocChecks(tender.id)
  const docsDone = bidDocuments.filter((d) => checks[d]).length
  const progress =
    left === null ? 0 : left < 0 ? 100 : Math.min(100, Math.max(5, 100 - left * 3))

  const barColor =
    left === null
      ? 'bg-muted'
      : left < 0 || left <= 5
        ? 'bg-alert'
        : left <= 14
          ? 'bg-gold'
          : 'bg-ok'

  function exportBid() {
    exportBidReport(tender!, score)
  }

  const tabs: { id: Tab; label: string }[] = [
    { id: 'overview', label: 'نظرة عامة' },
    { id: 'conditions', label: 'الشروط الحاكمة' },
    { id: 'materials', label: 'المواد' },
    { id: 'docs', label: `المستندات (${docsDone}/${bidDocuments.length})` },
  ]

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to="/tenders" className="inline-flex items-center gap-2 text-sm text-muted">
        <ArrowRight size={16} />
        كل المناقصات
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-sm text-forest">{tender.id}</p>
          <h2 className="siraj-h1 mt-1">{tender.title}</h2>
          <p className="mt-2 text-muted">
            {tender.authority} · {tender.city} · ملاءمة {score}/100
          </p>
        </div>
        <button
          type="button"
          onClick={exportBid}
          className="inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-sm font-semibold text-paper"
        >
          <FileDown size={16} />
          أنشئ تقرير عطاء PDF
        </button>
      </div>

      {/* Countdown bar */}
      <Card className="p-4">
        <div className="mb-2 flex justify-between text-sm">
          <span>العد التنازلي للموعد النهائي</span>
          <span className="font-semibold">
            {left === null ? '—' : left < 0 ? 'أُغلق التقديم' : `${left} يوماً · ${formatDate(tender.deadline)}`}
          </span>
        </div>
        <div className="h-2.5 overflow-hidden bg-sand-100">
          <div className={`h-full transition-all ${barColor}`} style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-1 text-[11px] text-muted">أخضر → ذهبي → أحمر حسب اقتراب الموعد</p>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-muted">القيمة التقديرية</p>
          <p className="mt-1 font-bold siraj-money">{omr(tender.valueOmr)}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">التصنيف</p>
          <p className="mt-1 font-bold">
            درجة {tender.gradeMin}–{tender.gradeMax}
          </p>
          <Badge tone={fit ? 'ok' : 'alert'}>{fit ? 'مطابق لـ Skills' : 'غير مطابق'}</Badge>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">ICV مطلوب — القيمة المحلية المضافة</p>
          <p className="mt-1 font-bold">{tender.icvRequired ?? '—'}%</p>
        </Card>
      </div>

      <div className="flex flex-wrap gap-1 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-4 py-2.5 text-sm font-medium ${
              tab === t.id ? 'border-b-2 border-forest text-forest' : 'text-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card className="p-6">
        {tab === 'overview' ? (
          <>
            <h3 className="font-bold">ملخص كراسة الشروط</h3>
            <ul className="mt-3 space-y-2 text-sm leading-7">
              {tender.summary.map((line) => (
                <li key={line}>• {line}</li>
              ))}
            </ul>
            <div className="mt-6">
              <SendWhatsAppButton tender={tender} />
            </div>
          </>
        ) : null}

        {tab === 'conditions' ? (
          <ul className="space-y-2 text-sm leading-7">
            {tender.conditions.map((line) => (
              <li key={line}>• {line}</li>
            ))}
          </ul>
        ) : null}

        {tab === 'materials' ? (
          (tender.requiredMaterials?.length ?? 0) > 0 ? (
            <table className="w-full text-sm">
              <thead>
                <tr className="text-right text-muted">
                  <th className="pb-2 font-medium">المادة</th>
                  <th className="pb-2 font-medium">الكمية</th>
                  <th className="pb-2 font-medium">الوحدة</th>
                </tr>
              </thead>
              <tbody>
                {tender.requiredMaterials!.map((m) => (
                  <tr key={m.name} className="border-t border-line">
                    <td className="py-2">{m.name}</td>
                    <td className="py-2 siraj-money">{m.qty ?? '—'}</td>
                    <td className="py-2">{m.unit ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <p className="text-sm text-muted">لا مواد مستخرجة لهذه المناقصة.</p>
          )
        ) : null}

        {tab === 'docs' ? (
          <>
            <p className="mb-4 text-sm text-muted">
              تُحفظ الاختيارات محلياً في المتصفح · أنجزت {docsDone} من {bidDocuments.length}
            </p>
            <ul className="space-y-3">
              {bidDocuments.map((doc) => (
                <li key={doc} className="flex items-center gap-3 text-sm">
                  <input
                    type="checkbox"
                    checked={Boolean(checks[doc])}
                    onChange={(e) => setDocCheck(tender.id, doc, e.target.checked)}
                    className="size-4 accent-forest"
                  />
                  <span className={checks[doc] ? 'text-muted line-through' : ''}>{doc}</span>
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </Card>
    </div>
  )
}
