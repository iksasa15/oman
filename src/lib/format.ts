export function omr(value: number) {
  return `${value.toLocaleString('ar-OM')} ر.ع`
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
