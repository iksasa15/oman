import type { ReactNode } from 'react'

export type BadgeTone = 'default' | 'ok' | 'alert' | 'gold'

const styles: Record<BadgeTone, string> = {
  default: 'border-line bg-sand-100 text-muted',
  ok: 'border-forest/25 bg-ok-soft text-ok',
  alert: 'border-alert/25 bg-alert-soft text-alert',
  gold: 'border-gold/30 bg-gold-100 text-gold',
}

/** الحالات الثلاث الدلالية: ok / alert / gold (+ default) */
export function Badge({
  children,
  tone = 'default',
  className = '',
}: {
  children: ReactNode
  tone?: BadgeTone
  className?: string
}) {
  return (
    <span
      className={`inline-flex border px-2 py-0.5 text-[11px] font-semibold ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  )
}
