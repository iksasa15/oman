import type { ReactNode } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  BrainCircuit,
  ClipboardCheck,
  Crosshair,
  FileLock2,
  LayoutDashboard,
  Lock,
  Percent,
  ShieldAlert,
} from 'lucide-react'
import { company } from '../data'

const links = [
  { to: '/', label: 'لوحة التحكم', icon: LayoutDashboard, end: true },
  { to: '/tenders', label: 'المناقصات', icon: Crosshair, end: false },
  { to: '/guardian', label: 'الحارس المالي', icon: ShieldAlert, end: false },
  { to: '/icv', label: 'القيمة المحلية ICV', icon: Percent, end: false },
  { to: '/extract', label: 'استخراج المناقصة', icon: BrainCircuit, end: false },
  { to: '/rehearsal', label: 'بروفة الاجتماع', icon: ClipboardCheck, end: false },
  { to: '/nda', label: 'اتفاقية السرية', icon: FileLock2, end: false },
]

export function Layout() {
  return (
    <div className="min-h-svh lg:grid lg:grid-cols-[260px_1fr]">
      <aside className="border-b border-line bg-ink text-sand print:hidden lg:border-b-0 lg:border-l">
        <div className="flex items-center justify-between gap-3 px-5 py-5 lg:block">
          <div>
            <p className="text-[11px] tracking-[0.18em] text-gold">MAJAN AI</p>
            <h1 className="mt-1 text-xl font-bold text-paper">{company.product}</h1>
            <p className="mt-1 text-sm text-sand/70">{company.name}</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-sand/80">
            <Lock size={12} />
            سري
          </span>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-3 lg:block lg:space-y-1 lg:px-3">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm whitespace-nowrap transition ${
                  isActive
                    ? 'bg-forest text-paper'
                    : 'text-sand/75 hover:bg-white/5 hover:text-paper'
                }`
              }
            >
              <link.icon size={18} />
              {link.label}
            </NavLink>
          ))}
        </nav>
        <p className="hidden px-5 py-6 text-xs leading-6 text-sand/45 lg:block">
          يعمل بالكامل داخل المتصفح بدون قاعدة بيانات. البيانات لا تُرسل إلى أي خادم.
        </p>
      </aside>

      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-paper/80 px-5 py-4 backdrop-blur print:hidden">
          <div>
            <p className="text-sm text-muted">{company.gradeLabel}</p>
            <p className="font-semibold">فرص · حماية صرف · تنبيه واتساب</p>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="rounded-full bg-forest/10 px-3 py-1 font-medium text-forest">
              MVP مجاني
            </span>
            <span className="rounded-full bg-gold/10 px-3 py-1 font-medium text-gold">
              سرية كاملة
            </span>
          </div>
        </header>
        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={`rounded-2xl border border-line bg-paper shadow-[0_12px_40px_rgba(18,38,28,0.05)] ${className}`}
    >
      {children}
    </section>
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
      <p className="text-sm text-muted">{label}</p>
      <p className={`mt-2 text-3xl font-bold ${valueColor}`}>{value}</p>
      {hint ? <p className="mt-2 text-xs text-muted">{hint}</p> : null}
    </Card>
  )
}
