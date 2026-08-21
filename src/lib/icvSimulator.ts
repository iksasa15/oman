import { isIcvExpired, spend, supplierById } from '../data'
import type { Supplier } from '../types'

export function calcIcvPercent(list: Supplier[], spendMap?: Map<string, number>) {
  const lines = spend.map((line) => ({
    ...line,
    amount: spendMap?.get(line.supplierId) ?? line.amount,
  }))
  const total = lines.reduce((sum, line) => sum + line.amount, 0)
  if (!total) return { total: 0, percent: 0 }

  let weighted = 0
  for (const line of lines) {
    const supplier = list.find((s) => s.id === line.supplierId) ?? supplierById(line.supplierId)
    if (!supplier) continue
    const share = line.amount / total
    const local = supplier.local ? 1 : 0.15
    const sme = supplier.sme ? 0.08 : 0
    const cert = supplier.icvCertified && !isIcvExpired(supplier) ? supplier.icvScore / 100 : 0.1
    const labor = supplier.omanWorkforce / 100
    weighted += share * (local * 0.45 + cert * 0.3 + labor * 0.17 + sme)
  }
  return { total, percent: Math.round(weighted * 1000) / 10 }
}

/** ماذا لو: استبدال إنفاق مورد بمورد آخر */
export function simulateSwap(fromId: string, toId: string, suppliers: Supplier[]) {
  const map = new Map(spend.map((line) => [line.supplierId, line.amount]))
  const fromAmt = map.get(fromId) ?? 0
  if (!fromAmt) return calcIcvPercent(suppliers)
  map.set(fromId, 0)
  map.set(toId, (map.get(toId) ?? 0) + fromAmt)
  return calcIcvPercent(suppliers, map)
}
