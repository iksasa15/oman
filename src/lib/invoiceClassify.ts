import type { InvoiceMatch } from '../types'

export function priceDeltaPercent(match: InvoiceMatch) {
  if (match.poPrice <= 0) return 0
  return ((match.invoicePrice - match.poPrice) / match.poPrice) * 100
}

export function driftOverTolerance(match: InvoiceMatch, tolerance: number): boolean {
  if (match.kind !== 'price') return false
  return priceDeltaPercent(match) > tolerance
}

/** تصنيف حي حسب حد التحمّل — يُستخدم في الحارس وقرارات اليوم */
export function classifyInvoice(
  match: InvoiceMatch,
  tolerance: number,
): 'ok' | 'alert' | 'gold' {
  if (match.kind === 'icv') return 'gold'
  if (match.kind === 'qty') return 'alert'
  if (match.kind === 'price') return driftOverTolerance(match, tolerance) ? 'alert' : 'ok'
  return 'ok'
}
