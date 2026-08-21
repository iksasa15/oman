import type { ButtonHTMLAttributes, ReactNode } from 'react'

type Tone = 'primary' | 'secondary' | 'gold' | 'alert' | 'ghost'
type Size = 'sm' | 'md' | 'lg'

const toneClass: Record<Tone, string> = {
  primary: 'bg-forest text-paper hover:bg-forest-2 border-transparent',
  secondary: 'bg-paper text-ink border-line hover:bg-sand-100',
  gold: 'bg-gold text-paper border-transparent hover:opacity-90',
  alert: 'bg-alert text-paper border-transparent hover:opacity-90',
  ghost: 'bg-transparent text-forest border-transparent hover:bg-ok-soft',
}

const sizeClass: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-4 py-2.5 text-sm',
  lg: 'px-5 py-3 text-base',
}

export function Button({
  children,
  tone = 'primary',
  size = 'md',
  cut = false,
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode
  tone?: Tone
  size?: Size
  cut?: boolean
}) {
  return (
    <button
      type="button"
      className={`inline-flex items-center justify-center gap-2 border font-semibold transition disabled:opacity-50 ${toneClass[tone]} ${sizeClass[size]} ${cut ? 'siraj-cut' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
