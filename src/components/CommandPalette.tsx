import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { FileText, Search, Truck, Crosshair } from 'lucide-react'
import { useSkillsData } from '../lib/useSkillsData'
import { useUi } from '../lib/ui'
import { omr } from '../lib/format'

type Hit = {
  id: string
  group: string
  title: string
  subtitle: string
  href: string
  icon: typeof Crosshair
}

export function CommandPalette() {
  const { cmdOpen, setCmdOpen } = useUi()
  const { tenders, suppliers, invoices } = useSkillsData()
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const hits = useMemo(() => {
    const query = q.trim().toLowerCase()
    const all: Hit[] = [
      ...tenders.map((t) => ({
        id: `t-${t.id}`,
        group: 'مناقصات',
        title: t.title,
        subtitle: `${t.authority} · ${t.city} · ${omr(t.valueOmr)}`,
        href: `/tenders/${t.id}`,
        icon: Crosshair,
      })),
      ...suppliers.map((s) => ({
        id: `s-${s.id}`,
        group: 'موردون',
        title: s.name,
        subtitle: `${s.category} · ${s.city}`,
        href: '/suppliers',
        icon: Truck,
      })),
      ...invoices.map((inv) => ({
        id: `i-${inv.invoiceNo}`,
        group: 'فواتير',
        title: inv.invoiceNo,
        subtitle: `${inv.vendor} · ${inv.item}`,
        href: '/guardian',
        icon: FileText,
      })),
    ]
    if (!query) return all.slice(0, 12)
    return all
      .filter(
        (h) =>
          h.title.toLowerCase().includes(query) ||
          h.subtitle.toLowerCase().includes(query) ||
          h.id.toLowerCase().includes(query),
      )
      .slice(0, 20)
  }, [q, tenders, suppliers, invoices])

  useEffect(() => {
    if (cmdOpen) {
      setQ('')
      setActive(0)
      window.setTimeout(() => inputRef.current?.focus(), 30)
    }
  }, [cmdOpen])

  useEffect(() => setActive(0), [q])

  if (!cmdOpen) return null

  function go(href: string) {
    setCmdOpen(false)
    navigate(href)
  }

  function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      setCmdOpen(false)
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(hits.length - 1, i + 1))
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(0, i - 1))
    }
    if (e.key === 'Enter' && hits[active]) {
      e.preventDefault()
      go(hits[active].href)
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-start bg-ink/50 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setCmdOpen(false)}
    >
      <div
        className="w-full max-w-xl overflow-hidden border border-line bg-paper shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={18} className="text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث في المناقصات والموردين والفواتير…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
          />
          <kbd className="hidden border border-line px-1.5 py-0.5 font-latin text-[10px] text-muted sm:inline">
            Esc
          </kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto py-2">
          {hits.length === 0 ? (
            <li className="px-4 py-6 text-center text-sm text-muted">لا نتائج</li>
          ) : (
            hits.map((h, i) => (
              <li key={h.id}>
                <button
                  type="button"
                  onClick={() => go(h.href)}
                  onMouseEnter={() => setActive(i)}
                  className={`flex w-full items-start gap-3 px-4 py-2.5 text-right text-sm ${
                    i === active ? 'bg-emerald-100 text-forest' : 'hover:bg-sand-100'
                  }`}
                >
                  <h.icon size={16} className="mt-0.5 shrink-0 opacity-70" />
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{h.title}</span>
                    <span className="block truncate text-xs text-muted">
                      {h.group} · {h.subtitle}
                    </span>
                  </span>
                </button>
              </li>
            ))
          )}
        </ul>
        <p className="border-t border-line px-4 py-2 text-[11px] text-muted">
          ⌘K / Ctrl+K · الأسهم للتنقل · Enter للفتح
        </p>
      </div>
    </div>
  )
}
