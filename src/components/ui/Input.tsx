import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from 'react'

const fieldClass =
  'w-full border border-line bg-paper px-3 py-2.5 text-sm text-ink outline-none transition placeholder:text-muted focus:border-forest focus:ring-1 focus:ring-forest/30 disabled:opacity-50'

export function Input({
  label,
  hint,
  error,
  className = '',
  id,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode
  hint?: string
  error?: string
}) {
  const inputId = id ?? (typeof label === 'string' ? label : undefined)
  return (
    <label className="block space-y-1.5 text-sm">
      {label ? <span className="font-semibold text-ink">{label}</span> : null}
      <input id={inputId} className={`${fieldClass} ${error ? 'border-alert' : ''} ${className}`} {...props} />
      {error ? <span className="text-xs text-alert">{error}</span> : null}
      {!error && hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  )
}

export function Textarea({
  label,
  hint,
  error,
  className = '',
  id,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: ReactNode
  hint?: string
  error?: string
}) {
  const inputId = id ?? (typeof label === 'string' ? label : undefined)
  return (
    <label className="block space-y-1.5 text-sm">
      {label ? <span className="font-semibold text-ink">{label}</span> : null}
      <textarea
        id={inputId}
        className={`${fieldClass} min-h-24 resize-y ${error ? 'border-alert' : ''} ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-alert">{error}</span> : null}
      {!error && hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  )
}

export function Select({
  label,
  hint,
  error,
  className = '',
  id,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & {
  label?: ReactNode
  hint?: string
  error?: string
  children: ReactNode
}) {
  const inputId = id ?? (typeof label === 'string' ? label : undefined)
  return (
    <label className="block space-y-1.5 text-sm">
      {label ? <span className="font-semibold text-ink">{label}</span> : null}
      <select
        id={inputId}
        className={`${fieldClass} ${error ? 'border-alert' : ''} ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-alert">{error}</span> : null}
      {!error && hint ? <span className="text-xs text-muted">{hint}</span> : null}
    </label>
  )
}
