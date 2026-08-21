import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bookmark, Columns2, Crosshair, LayoutGrid, List, LoaderCircle } from 'lucide-react'
import { platforms } from '../data'
import { fitScore, fitScoreColor, fitScoreSoftBg, fitTone } from '../lib/fitScore'
import { isFit } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import { daysLeft, formatDate, omr } from '../lib/format'
import { Badge, Card } from '../components/Layout'
import { SendWhatsAppButton } from '../components/SendWhatsAppButton'
import type { Tender } from '../types'

type SortKey = 'fit' | 'deadline' | 'value' | 'city'

function ScorePill({ tender }: { tender: Tender }) {
  const score = fitScore(tender)
  const color = fitScoreColor(score)
  const bg = fitScoreSoftBg(score)
  return (
    <span
      className="siraj-money inline-block px-2 py-0.5 text-xs font-bold"
      style={{ color, background: bg }}
      title={`ملاءمة ${score}/100 · ${fitTone(score)}`}
    >
      {score}
    </span>
  )
}

export function Tenders() {
  const { tenders, trackedIds, toggleTracked } = useSkillsData()
  const [scanning, setScanning] = useState(false)
  const [scannedAt, setScannedAt] = useState('اليوم 06:00')
  const [view, setView] = useState<'table' | 'cards'>('table')
  const [onlyFit, setOnlyFit] = useState(false)
  const [city, setCity] = useState('الكل')
  const [authority, setAuthority] = useState('الكل')
  const [sort, setSort] = useState<SortKey>('fit')
  const [sortAsc, setSortAsc] = useState(false)
  const [compare, setCompare] = useState<string[]>([])

  const cities = useMemo(
    () => ['الكل', ...Array.from(new Set(tenders.map((t) => t.city)))],
    [tenders],
  )
  const authorities = useMemo(
    () => ['الكل', ...Array.from(new Set(tenders.map((t) => t.authority)))],
    [tenders],
  )

  const rows = useMemo(() => {
    let list = tenders.filter((t) => {
      if (onlyFit && !isFit(t)) return false
      if (city !== 'الكل' && t.city !== city) return false
      if (authority !== 'الكل' && t.authority !== authority) return false
      return true
    })
    list = [...list].sort((a, b) => {
      let cmp = 0
      if (sort === 'fit') cmp = fitScore(b) - fitScore(a)
      else if (sort === 'value') cmp = b.valueOmr - a.valueOmr
      else if (sort === 'city') cmp = a.city.localeCompare(b.city, 'ar')
      else cmp = a.deadline.localeCompare(b.deadline)
      // fit/value افتراضياً تنازلي؛ الموعد تصاعدي (الأقرب أولاً)
      if (sort === 'deadline') return sortAsc ? -cmp : cmp
      return sortAsc ? -cmp : cmp
    })
    return list
  }, [tenders, onlyFit, city, authority, sort, sortAsc])

  const pair = compare
    .map((id) => tenders.find((t) => t.id === id))
    .filter(Boolean) as Tender[]

  function scan() {
    setScanning(true)
    window.setTimeout(() => {
      setScanning(false)
      setScannedAt(
        new Intl.DateTimeFormat('ar-OM', { hour: '2-digit', minute: '2-digit' }).format(new Date()),
      )
    }, 1200)
  }

  function toggleCompare(id: string) {
    setCompare((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id)
      if (prev.length >= 2) return [prev[1], id]
      return [...prev, id]
    })
  }

  function setSortKey(key: SortKey) {
    if (sort === key) setSortAsc((v) => !v)
    else {
      setSort(key)
      setSortAsc(false)
    }
  }

  const sortMark = (key: SortKey) => (sort === key ? (sortAsc ? ' ↑' : ' ↓') : '')

  return (
    <div className="min-w-0 space-y-6 overflow-x-hidden">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm font-medium text-forest">تبويب المناقصات</p>
          <h2 className="siraj-h1 mt-1">الفرص الحية المكتشفة</h2>
          <p className="mt-2 max-w-2xl text-muted">
            جدول ذكي: فرز القيمة/الموعد/الملاءمة، فلترة، ومتابعة — مع تبديل لبطاقات.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <div className="flex border border-line bg-paper">
            <button
              type="button"
              onClick={() => setView('table')}
              className={`px-3 py-2 text-sm ${view === 'table' ? 'bg-forest text-paper' : ''}`}
            >
              <List size={16} className="inline" /> جدول
            </button>
            <button
              type="button"
              onClick={() => setView('cards')}
              className={`px-3 py-2 text-sm ${view === 'cards' ? 'bg-forest text-paper' : ''}`}
            >
              <LayoutGrid size={16} className="inline" /> بطاقات
            </button>
          </div>
          <button
            type="button"
            onClick={scan}
            disabled={scanning}
            className="inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-sm font-semibold text-paper disabled:opacity-60"
          >
            {scanning ? <LoaderCircle size={16} className="animate-spin" /> : <Crosshair size={16} />}
            {scanning ? 'جاري المسح…' : 'مسح المنصات'}
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 text-sm">
        <label className="flex items-center gap-2 border border-line bg-paper px-3 py-2">
          <input type="checkbox" checked={onlyFit} onChange={(e) => setOnlyFit(e.target.checked)} />
          مناسبة فقط
        </label>
        <select
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="border border-line bg-paper px-3 py-2"
          aria-label="المدينة"
        >
          {cities.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={authority}
          onChange={(e) => setAuthority(e.target.value)}
          className="border border-line bg-paper px-3 py-2"
          aria-label="الجهة"
        >
          {authorities.map((a) => (
            <option key={a}>{a}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value as SortKey)
            setSortAsc(false)
          }}
          className="border border-line bg-paper px-3 py-2"
          aria-label="الفرز"
        >
          <option value="fit">فرز: الملاءمة</option>
          <option value="deadline">فرز: الموعد (أيام متبقية)</option>
          <option value="value">فرز: القيمة</option>
          <option value="city">فرز: المدينة</option>
        </select>
        <span className="self-center text-xs text-muted">
          {rows.length} فرصة · {platforms[0]} · {scannedAt}
        </span>
      </div>

      <p className="flex flex-wrap gap-3 text-[11px] text-muted">
        <span>
          ملاءمة: <span className="font-semibold text-ok">≥70 أخضر</span> ·{' '}
          <span className="font-semibold text-gold">45–69 ذهبي</span> ·{' '}
          <span className="font-semibold text-alert">&lt;45 أحمر</span>
        </span>
      </p>

      {pair.length === 2 ? (
        <Card className="p-5">
          <div className="mb-3 flex items-center gap-2 font-bold">
            <Columns2 size={18} className="text-forest" />
            مقارنة جانبية
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {pair.map((t) => (
              <div key={t.id} className="min-w-0 border border-line p-4">
                <p className="break-words font-semibold">{t.title}</p>
                <dl className="mt-3 space-y-1 text-sm">
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">القيمة</dt>
                    <dd className="siraj-money">{omr(t.valueOmr)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">ICV مطلوب</dt>
                    <dd>{t.icvRequired ?? '—'}%</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">الموعد</dt>
                    <dd>{formatDate(t.deadline)}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-muted">الملاءمة</dt>
                    <dd>
                      <ScorePill tender={t} />
                    </dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <p className="text-xs text-muted">اختر مناقصتين للمقارنة (عمود المقارنة).</p>
      )}

      {view === 'table' ? (
        <Card className="min-w-0 overflow-x-auto p-0">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-sand-100 text-xs text-muted">
              <tr>
                <th className="px-3 py-3 text-right font-medium">مقارنة</th>
                <th className="px-3 py-3 text-right font-medium">المناقصة</th>
                <th className="px-3 py-3 text-right font-medium">
                  <button type="button" className="font-medium hover:text-forest" onClick={() => setSortKey('city')}>
                    المدينة{sortMark('city')}
                  </button>
                </th>
                <th className="px-3 py-3 text-right font-medium">
                  <button type="button" className="font-medium hover:text-forest" onClick={() => setSortKey('value')}>
                    القيمة{sortMark('value')}
                  </button>
                </th>
                <th className="px-3 py-3 text-right font-medium">
                  <button
                    type="button"
                    className="font-medium hover:text-forest"
                    onClick={() => setSortKey('deadline')}
                  >
                    الأيام{sortMark('deadline')}
                  </button>
                </th>
                <th className="px-3 py-3 text-right font-medium">
                  <button type="button" className="font-medium hover:text-forest" onClick={() => setSortKey('fit')}>
                    ملاءمة{sortMark('fit')}
                  </button>
                </th>
                <th className="px-3 py-3 text-right font-medium">متابعة</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((t) => {
                const left = daysLeft(t.deadline)
                return (
                  <tr key={t.id} className="border-t border-line hover:bg-sand/60">
                    <td className="px-3 py-3">
                      <input
                        type="checkbox"
                        checked={compare.includes(t.id)}
                        onChange={() => toggleCompare(t.id)}
                        aria-label={`قارن ${t.title}`}
                      />
                    </td>
                    <td className="max-w-[220px] px-3 py-3 sm:max-w-none">
                      <Link
                        to={`/tenders/${t.id}`}
                        className="break-words font-semibold text-forest hover:underline"
                      >
                        {t.title}
                      </Link>
                      <p className="truncate text-xs text-muted">{t.authority}</p>
                    </td>
                    <td className="px-3 py-3 whitespace-nowrap">{t.city}</td>
                    <td className="px-3 py-3 siraj-money whitespace-nowrap">{omr(t.valueOmr)}</td>
                    <td className="px-3 py-3">
                      <Badge tone={left < 0 || left <= 7 ? 'alert' : left <= 21 ? 'gold' : 'ok'}>
                        {left < 0 ? 'منتهية' : `${left}ي`}
                      </Badge>
                    </td>
                    <td className="px-3 py-3">
                      <ScorePill tender={t} />
                    </td>
                    <td className="px-3 py-3">
                      <button
                        type="button"
                        onClick={() => toggleTracked(t.id)}
                        className={trackedIds.includes(t.id) ? 'text-gold' : 'text-muted'}
                        title="تمت المتابعة"
                      >
                        <Bookmark size={18} fill={trackedIds.includes(t.id) ? 'currentColor' : 'none'} />
                      </button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {rows.map((t) => (
            <Card key={t.id} className="min-w-0 p-5">
              <div className="flex items-start justify-between gap-2">
                <Link to={`/tenders/${t.id}`} className="min-w-0 break-words font-bold hover:text-forest">
                  {t.title}
                </Link>
                <ScorePill tender={t} />
              </div>
              <p className="mt-1 text-sm text-muted">
                {t.city} · {omr(t.valueOmr)} · {formatDate(t.deadline)}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <SendWhatsAppButton tender={t} />
                <button
                  type="button"
                  onClick={() => toggleTracked(t.id)}
                  className="border border-line px-3 py-2 text-xs"
                >
                  {trackedIds.includes(t.id) ? 'متابَعة ✓' : 'تتبع'}
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompare(t.id)}
                  className="border border-line px-3 py-2 text-xs"
                >
                  {compare.includes(t.id) ? 'في المقارنة' : 'قارن'}
                </button>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  )
}
