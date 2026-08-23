import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import {
  Crosshair,
  FileDown,
  LayoutDashboard,
  Lock,
  Percent,
  ShieldAlert,
} from 'lucide-react'
import { company } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { useUi } from '../lib/ui'
import { exportWeeklyReport } from '../lib/pdfReport'
import { CommandPalette } from './CommandPalette'
import { NotificationCenter } from './NotificationCenter'
import { Card } from './ui'

export { Badge, Card } from './ui'

/** قائمة العرض للمستشارين — الركائز الثلاث فقط */
const links = [
  { to: '/', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
  { to: '/tenders', label: 'المناقصات', icon: Crosshair, end: false },
  { to: '/guardian', label: 'الحارس المالي', icon: ShieldAlert, end: false },
  { to: '/icv', label: 'القيمة المحلية المضافة', icon: Percent, end: false },
]

export function Layout() {
  const { pathname } = useLocation()
  const blueprint = pathname === '/'
  const { presentation } = useUi()
  const { tenders, invoices, suppliers, icv, auditLog, pushAudit } = useSkillsData()

  function weekly() {
    exportWeeklyReport({
      tenders,
      invoices,
      suppliers,
      icvPercent: icv.percent,
      icvTotal: icv.total,
      auditCount: auditLog.length,
    })
    pushAudit('export_report', 'تصدير التقرير الأسبوعي الشامل PDF')
  }

  if (presentation) {
    return (
      <div className="min-h-svh bg-sand">
        <main className="p-4 sm:p-8">
          <Outlet />
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[248px_1fr]">
      <aside className="border-b border-white/8 bg-charcoal text-sand-100 print:hidden lg:sticky lg:top-0 lg:flex lg:h-svh lg:flex-col lg:border-b-0 lg:border-l lg:border-white/8">
        <div className="flex items-center justify-between gap-3 px-5 py-5 lg:block">
          <div>
            <p className="font-latin text-[10px] tracking-[0.22em] text-gold/90">MAJAN AI · SIRAJ</p>
            <h1 className="mt-1.5 text-xl font-bold text-paper">{company.product}</h1>
            <p className="mt-1 text-sm text-sand-100/55">{company.name}</p>
          </div>
          <span className="inline-flex items-center gap-1 border border-gold/35 bg-gold/10 px-2.5 py-1 text-[11px] font-medium text-gold">
            <Lock size={12} />
            سري
          </span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:min-h-0 lg:flex-1 lg:flex-col lg:space-y-0.5 lg:overflow-y-auto lg:px-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2.5 text-sm whitespace-nowrap transition ${
                  isActive
                    ? 'border-r-2 border-gold bg-white/10 text-paper'
                    : 'border-r-2 border-transparent text-sand-100/65 hover:bg-white/5 hover:text-paper'
                }`
              }
            >
              <link.icon size={17} strokeWidth={1.75} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden px-5 py-5 lg:block">
          <p className="mb-3 text-xs leading-6 text-sand-100/35">
            ثلاث ركائز: فرص · حماية صرف · قيمة محلية
          </p>
          <Link
            to="/rehearsal"
            className="text-[11px] text-sand-100/40 underline decoration-sand-100/20 underline-offset-4 hover:text-gold/80"
          >
            مسار العرض
          </Link>
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/90 px-5 py-3 backdrop-blur print:hidden">
          <div>
            <p className="siraj-caption">{company.gradeLabel}</p>
            <p className="font-semibold text-ink">فرص · حماية صرف · القيمة المحلية المضافة</p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={weekly}
              className="inline-flex items-center gap-1.5 border border-forest/30 bg-ok-soft px-2.5 py-1.5 text-xs font-semibold text-forest"
              title="تقرير أسبوعي شامل"
            >
              <FileDown size={14} />
              <span className="hidden sm:inline">تقرير أسبوعي</span>
            </button>
            <NotificationCenter />
          </div>
        </header>
        <main className={`p-4 sm:p-6 lg:p-8 ${blueprint ? 'siraj-blueprint' : 'bg-sand'}`}>
          <Outlet />
        </main>
      </div>
      <CommandPalette />
    </div>
  )
}

export function Stat({
  label,
  value,
  hint,
  tone = 'default',
}: {
  label: string
  value: string
  hint?: string
  tone?: 'default' | 'alert' | 'ok' | 'gold'
}) {
  const valueColor = {
    default: 'text-ink',
    alert: 'text-alert',
    ok: 'text-ok',
    gold: 'text-gold',
  }[tone]

  return (
    <Card className="p-5">
      <p className="siraj-caption">{label}</p>
      <p className={`siraj-money mt-2 text-3xl font-bold ${valueColor}`}>{value}</p>
      {hint ? <p className="mt-1 text-xs text-muted">{hint}</p> : null}
    </Card>
  )
}
