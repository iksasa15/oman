/** أرقام إنجليزية مالية (سِراج 1.3) — ليست هندية */
export function latinNum(value: number, fractionDigits = 0) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  })
}

export function omr(value: number) {
  const digits = Number.isInteger(value) ? 0 : 3
  return `${latinNum(value, digits)} ر.ع`
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat('ar-OM', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(`${iso}T12:00:00`))
}

export function daysLeft(iso: string) {
  const now = new Date()
  const end = new Date(`${iso}T12:00:00`)
  return Math.ceil((end.getTime() - now.getTime()) / 86_400_000)
}
