import type { ReactNode } from 'react'

/** بطاقة سِراج — زاوية قص اختيارية للحالات */
export function Card({
  children,
  className = '',
  cut = false,
}: {
  children: ReactNode
  className?: string
  cut?: boolean
}) {
  return (
    <section className={`siraj-card ${cut ? 'siraj-cut' : ''} ${className}`}>{children}</section>
  )
}
