import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { projectDeliveries } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { Card } from '../components/Layout'

type Kind = 'tender' | 'icv' | 'delivery'

const kindStyle: Record<Kind, string> = {
  tender: 'bg-forest text-paper',
  icv: 'bg-gold text-paper',
  delivery: 'bg-charcoal text-paper',
}

const kindLabel: Record<Kind, string> = {
  tender: 'موعد مناقصة',
  icv: 'انتهاء ICV',
  delivery: 'تسليم مشروع',
}

const monthNames = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
]

const weekDays = ['أحد', 'إثنين', 'ثلاثاء', 'أربعاء', 'خميس', 'جمعة', 'سبت']

export function CalendarView() {
  const { tenders, suppliers } = useSkillsData()
  const [cursor, setCursor] = useState(() => new Date(2026, 7, 1)) // أغسطس 2026

  const events = useMemo(() => {
    const list: { date: string; title: string; kind: Kind; href?: string }[] = []
    for (const t of tenders) {
      if (!t.deadline) continue
      list.push({
        date: t.deadline,
        title: t.title,
        kind: 'tender',
        href: `/tenders/${t.id}`,
      })
    }
    for (const s of suppliers) {
      if (!s.icvExpiresOn) continue
      list.push({
        date: s.icvExpiresOn,
        title: `شهادة ${s.name}`,
        kind: 'icv',
        href: '/icv',
      })
    }
    for (const d of projectDeliveries) {
      list.push({ date: d.date, title: d.title, kind: 'delivery' })
    }
    return list
  }, [tenders, suppliers])

  const year = cursor.getFullYear()
  const month = cursor.getMonth()
  const firstDow = new Date(year, month, 1).getDay()
  const daysInMonth = new Date(year, month + 1, 0).getDate()

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDow }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ]

  function dayEvents(day: number) {
    const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    return events.filter((e) => e.date === iso)
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">صفحة جديدة</p>
        <h2 className="siraj-h1 mt-1">التقويم الموحّد</h2>
        <p className="mt-2 max-w-2xl text-muted">
          ثلاثة ألوان: مناقصات (أخضر) · انتهاء ICV (ذهبي) · تسليم مشاريع (فحمي) — من نفس بيانات
          المناقصات والموردين.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 text-xs">
        {(Object.keys(kindLabel) as Kind[]).map((k) => (
          <span key={k} className={`px-2 py-1 ${kindStyle[k]}`}>
            {kindLabel[k]}
          </span>
        ))}
      </div>

      <Card className="p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setCursor(new Date(year, month - 1, 1))}
            className="border border-line p-2"
          >
            <ChevronRight size={18} />
          </button>
          <h3 className="text-lg font-bold">
            {monthNames[month]} {year}
          </h3>
          <button
            type="button"
            onClick={() => setCursor(new Date(year, month + 1, 1))}
            className="border border-line p-2"
          >
            <ChevronLeft size={18} />
          </button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center text-xs text-muted">
          {weekDays.map((d) => (
            <div key={d} className="py-2 font-medium">
              {d}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (day === null) return <div key={`e-${i}`} className="min-h-20 bg-sand-100/40" />
            const evs = dayEvents(day)
            return (
              <div key={day} className="min-h-20 border border-line bg-paper p-1.5 text-right">
                <p className="siraj-money text-xs font-semibold">{day}</p>
                <ul className="mt-1 space-y-0.5">
                  {evs.slice(0, 3).map((e) => {
                    const chip = (
                      <span
                        className={`block truncate px-1 py-0.5 text-[9px] leading-4 ${kindStyle[e.kind]}`}
                        title={e.title}
                      >
                        {e.title}
                      </span>
                    )
                    return (
                      <li key={`${e.date}-${e.title}`}>
                        {e.href ? <Link to={e.href}>{chip}</Link> : chip}
                      </li>
                    )
                  })}
                  {evs.length > 3 ? (
                    <li className="text-[9px] text-muted">+{evs.length - 3}</li>
                  ) : null}
                </ul>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
