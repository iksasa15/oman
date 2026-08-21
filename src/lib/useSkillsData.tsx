import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import {
  calcIcv,
  demoInvoices,
  spend,
  suppliers as seedSuppliers,
  tenders as seedTenders,
} from '../data'
import type { InvoiceMatch, Supplier, Tender } from '../types'

function withFallbackSpend(list: Supplier[]): Supplier[] {
  return list.map((supplier) => {
    if (supplier.spendOmr) return supplier
    const line = spend.find((item) => item.supplierId === supplier.id)
    return { ...supplier, spendOmr: line?.amount ?? 0 }
  })
}

type SkillsData = {
  tenders: Tender[]
  suppliers: Supplier[]
  invoices: InvoiceMatch[]
  icv: { total: number; percent: number }
  upsertInvoice: (match: InvoiceMatch) => void
  addTender: (tender: Tender) => void
}

const SkillsDataContext = createContext<SkillsData | null>(null)

export function SkillsDataProvider({ children }: { children: ReactNode }) {
  const [tenders, setTenders] = useState<Tender[]>(seedTenders)
  const [invoices, setInvoices] = useState<InvoiceMatch[]>(demoInvoices)
  const suppliers = useMemo(() => withFallbackSpend(seedSuppliers), [])
  const icv = useMemo(() => calcIcv(), [])

  const upsertInvoice = useCallback((match: InvoiceMatch) => {
    setInvoices((current) => [match, ...current.filter((item) => item.invoiceNo !== match.invoiceNo)])
  }, [])

  const addTender = useCallback((tender: Tender) => {
    setTenders((current) => (current.some((item) => item.id === tender.id) ? current : [tender, ...current]))
  }, [])

  const value = useMemo(
    () => ({
      tenders,
      suppliers,
      invoices,
      icv,
      upsertInvoice,
      addTender,
    }),
    [tenders, suppliers, invoices, icv, upsertInvoice, addTender],
  )

  return <SkillsDataContext.Provider value={value}>{children}</SkillsDataContext.Provider>
}

export function useSkillsData() {
  const context = useContext(SkillsDataContext)
  if (!context) {
    throw new Error('useSkillsData must be used inside SkillsDataProvider')
  }
  return context
}
