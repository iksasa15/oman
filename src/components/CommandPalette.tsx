import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Command } from 'cmdk'
import { Crosshair, FileText, Search, Truck } from 'lucide-react'
import { useSkillsData } from '../lib/useSkillsData'
import { useUi } from '../lib/ui'
import { omr } from '../lib/format'

/**
 * يوم 12 — بحث شامل ⌘K عبر cmdk
 * مناقصات · موردون · فواتير
 */
export function CommandPalette() {
  const { cmdOpen, setCmdOpen } = useUi()
  const { tenders, suppliers, invoices } = useSkillsData()
  const [q, setQ] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (cmdOpen) setQ('')
  }, [cmdOpen])

  const counts = useMemo(
    () => ({
      tenders: tenders.length,
      suppliers: suppliers.length,
      invoices: invoices.length,
    }),
    [tenders, suppliers, invoices],
  )

  if (!cmdOpen) return null

  function go(href: string) {
    setCmdOpen(false)
    navigate(href)
  }

  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-start bg-ink/50 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={() => setCmdOpen(false)}
    >
      <Command
        label="بحث شامل"
        className="w-full max-w-xl overflow-hidden border border-line bg-paper text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setCmdOpen(false)
        }}
        shouldFilter
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3">
          <Search size={18} className="shrink-0 text-muted" />
          <Command.Input
            value={q}
            onValueChange={setQ}
            placeholder="ابحث في المناقصات والموردين والفواتير…"
            className="w-full bg-transparent text-sm outline-none placeholder:text-muted"
            autoFocus
          />
          <kbd className="hidden border border-line px-1.5 py-0.5 font-latin text-[10px] text-muted sm:inline">
            Esc
          </kbd>
        </div>

        <Command.List className="max-h-80 overflow-y-auto py-2">
          <Command.Empty className="px-4 py-6 text-center text-sm text-muted">لا نتائج</Command.Empty>

          <Command.Group
            heading={`مناقصات (${counts.tenders})`}
            className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted"
          >
            {tenders.map((t) => (
              <Command.Item
                key={`t-${t.id}`}
                value={`${t.title} ${t.authority} ${t.city} ${t.id}`}
                onSelect={() => go(`/tenders/${t.id}`)}
                className="flex cursor-pointer items-start gap-3 px-4 py-2.5 text-sm aria-selected:bg-emerald-100 aria-selected:text-forest"
              >
                <Crosshair size={16} className="mt-0.5 shrink-0 opacity-70" />
                <span className="min-w-0">
                  <span className="block font-semibold">{t.title}</span>
                  <span className="block truncate text-xs text-muted">
                    {t.authority} · {t.city} · {omr(t.valueOmr)}
                  </span>
                </span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading={`موردون (${counts.suppliers})`}
            className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted"
          >
            {suppliers.map((s) => (
              <Command.Item
                key={`s-${s.id}`}
                value={`${s.name} ${s.category} ${s.city}`}
                onSelect={() => go('/suppliers')}
                className="flex cursor-pointer items-start gap-3 px-4 py-2.5 text-sm aria-selected:bg-emerald-100 aria-selected:text-forest"
              >
                <Truck size={16} className="mt-0.5 shrink-0 opacity-70" />
                <span className="min-w-0">
                  <span className="block font-semibold">{s.name}</span>
                  <span className="block truncate text-xs text-muted">
                    {s.category} · {s.city}
                  </span>
                </span>
              </Command.Item>
            ))}
          </Command.Group>

          <Command.Group
            heading={`فواتير (${counts.invoices})`}
            className="[&_[cmdk-group-heading]]:px-4 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-muted"
          >
            {invoices.map((inv) => (
              <Command.Item
                key={`i-${inv.invoiceNo}`}
                value={`${inv.invoiceNo} ${inv.vendor} ${inv.item}`}
                onSelect={() => go('/guardian')}
                className="flex cursor-pointer items-start gap-3 px-4 py-2.5 text-sm aria-selected:bg-emerald-100 aria-selected:text-forest"
              >
                <FileText size={16} className="mt-0.5 shrink-0 opacity-70" />
                <span className="min-w-0">
                  <span className="block font-semibold font-latin">{inv.invoiceNo}</span>
                  <span className="block truncate text-xs text-muted">
                    {inv.vendor} · {inv.item}
                  </span>
                </span>
              </Command.Item>
            ))}
          </Command.Group>
        </Command.List>

        <p className="border-t border-line px-4 py-2 text-[11px] text-muted">
          ⌘K / Ctrl+K · cmdk · الأسهم · Enter
        </p>
      </Command>
    </div>
  )
}
