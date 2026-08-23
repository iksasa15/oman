import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  auditSeed,
  calcIcv,
  demoInvoices,
  isIcvExpired,
  spend,
  suppliers as seedSuppliers,
  tenders as seedTenders,
} from '../data'
import { CURRENT_USER, currentRole } from './roles'
import { classifyInvoice } from './invoiceClassify'
import { isFit } from './skills'
import type {
  AppNotification,
  AuditAction,
  AuditEntry,
  ExtractionRecord,
  InvoiceMatch,
  Supplier,
  Tender,
} from '../types'

const LS = {
  tracked: 'majan-tracked',
  decisions: 'majan-decisions-done',
  tolerance: 'majan-tolerance',
  ratings: 'majan-ratings',
  history: 'majan-extract-history',
  docs: 'majan-bid-docs',
  audit: 'majan-audit',
  notifRead: 'majan-notif-read',
}

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function withFallbackSpend(list: Supplier[]): Supplier[] {
  return list.map((supplier) => {
    if (supplier.spendOmr) return supplier
    const line = spend.find((item) => item.supplierId === supplier.id)
    return { ...supplier, spendOmr: line?.amount ?? 0 }
  })
}

function makeAudit(action: AuditAction, summary: string, ref?: string): AuditEntry {
  const role = currentRole()
  return {
    id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    at: new Date().toISOString(),
    actorId: CURRENT_USER.id,
    actorName: CURRENT_USER.name,
    roleLabel: role.labelAr,
    action,
    summary,
    ref,
  }
}

function seedAudit(): AuditEntry[] {
  return [...auditSeed]
}

type SkillsData = {
  tenders: Tender[]
  suppliers: Supplier[]
  invoices: InvoiceMatch[]
  icv: { total: number; percent: number }
  trackedIds: string[]
  decisionDone: Record<string, boolean>
  tolerance: number
  extractHistory: ExtractionRecord[]
  auditLog: AuditEntry[]
  notifications: AppNotification[]
  unreadCount: number
  notifReadIds: string[]
  upsertInvoice: (match: InvoiceMatch) => void
  addTender: (tender: Tender) => void
  toggleTracked: (id: string) => void
  setDecisionDone: (id: string, done: boolean) => void
  setTolerance: (n: number) => void
  setSupplierRating: (id: string, rating: number) => void
  pushExtract: (record: ExtractionRecord) => void
  getDocChecks: (tenderId: string) => Record<string, boolean>
  setDocCheck: (tenderId: string, doc: string, checked: boolean) => void
  pushAudit: (action: AuditAction, summary: string, ref?: string) => void
  markNotifRead: (id: string) => void
  markAllNotifsRead: () => void
}

const SkillsDataContext = createContext<SkillsData | null>(null)

export function SkillsDataProvider({ children }: { children: ReactNode }) {
  const [tenders, setTenders] = useState<Tender[]>(seedTenders)
  const [invoices, setInvoices] = useState<InvoiceMatch[]>(demoInvoices)
  const [trackedIds, setTrackedIds] = useState<string[]>(() => loadJson(LS.tracked, []))
  const [decisionDone, setDecisionDoneState] = useState<Record<string, boolean>>(() =>
    loadJson(LS.decisions, {}),
  )
  const [tolerance, setToleranceState] = useState(() => loadJson(LS.tolerance, 2))
  const [ratings, setRatings] = useState<Record<string, number>>(() => loadJson(LS.ratings, {}))
  const [extractHistory, setExtractHistory] = useState<ExtractionRecord[]>(() =>
    loadJson(LS.history, []),
  )
  const [docChecks, setDocChecks] = useState<Record<string, Record<string, boolean>>>(() =>
    loadJson(LS.docs, {}),
  )
  const [auditLog, setAuditLog] = useState<AuditEntry[]>(() => {
    const stored = loadJson<AuditEntry[] | null>(LS.audit, null)
    return stored?.length ? stored : seedAudit()
  })
  const [notifReadIds, setNotifReadIds] = useState<string[]>(() => loadJson(LS.notifRead, []))

  const baseSuppliers = useMemo(() => withFallbackSpend(seedSuppliers), [])
  const suppliers = useMemo(
    () =>
      baseSuppliers.map((s) => ({
        ...s,
        rating: ratings[s.id] ?? s.rating ?? 3,
      })),
    [baseSuppliers, ratings],
  )
  const icv = useMemo(() => calcIcv(), [])

  const notifications = useMemo(() => {
    const list: AppNotification[] = []
    for (const inv of invoices) {
      if (classifyInvoice(inv, tolerance) === 'alert') {
        list.push({
          id: `inv-${inv.invoiceNo}`,
          kind: 'invoice',
          title: `فاتورة موقوفة: ${inv.invoiceNo} — ${inv.vendor}`,
          href: '/guardian',
          at: new Date().toISOString().slice(0, 10),
        })
      }
      if (inv.kind === 'icv') {
        list.push({
          id: `icv-inv-${inv.invoiceNo}`,
          kind: 'icv',
          title: `شهادة ICV منتهية مرتبطة بـ ${inv.invoiceNo}`,
          href: '/icv',
          at: new Date().toISOString().slice(0, 10),
        })
      }
    }
    for (const s of suppliers) {
      if (isIcvExpired(s) && s.icvExpiresOn) {
        list.push({
          id: `icv-sup-${s.id}`,
          kind: 'icv',
          title: `شهادة تنتهي/منتهية: ${s.name}`,
          href: '/icv',
          at: s.icvExpiresOn,
        })
      }
    }
    const fitTenders = tenders.filter(isFit)
    for (const t of (fitTenders.length ? fitTenders : tenders).slice(0, 5)) {
      list.push({
        id: `tender-${t.id}`,
        kind: 'tender',
        title: `مناقصة مناسبة: ${t.title}`,
        href: `/tenders/${t.id}`,
        at: t.deadline,
      })
    }
    return list
  }, [invoices, suppliers, tenders, tolerance])

  const unreadCount = useMemo(
    () => notifications.filter((n) => !notifReadIds.includes(n.id)).length,
    [notifications, notifReadIds],
  )

  useEffect(() => localStorage.setItem(LS.tracked, JSON.stringify(trackedIds)), [trackedIds])
  useEffect(
    () => localStorage.setItem(LS.decisions, JSON.stringify(decisionDone)),
    [decisionDone],
  )
  useEffect(() => localStorage.setItem(LS.tolerance, JSON.stringify(tolerance)), [tolerance])
  useEffect(() => localStorage.setItem(LS.ratings, JSON.stringify(ratings)), [ratings])
  useEffect(
    () => localStorage.setItem(LS.history, JSON.stringify(extractHistory)),
    [extractHistory],
  )
  useEffect(() => localStorage.setItem(LS.docs, JSON.stringify(docChecks)), [docChecks])
  useEffect(() => localStorage.setItem(LS.audit, JSON.stringify(auditLog)), [auditLog])
  useEffect(
    () => localStorage.setItem(LS.notifRead, JSON.stringify(notifReadIds)),
    [notifReadIds],
  )

  const pushAudit = useCallback((action: AuditAction, summary: string, ref?: string) => {
    setAuditLog((prev) => [makeAudit(action, summary, ref), ...prev].slice(0, 100))
  }, [])

  const upsertInvoice = useCallback(
    (match: InvoiceMatch) => {
      setInvoices((current) => [match, ...current.filter((item) => item.invoiceNo !== match.invoiceNo)])
      if (match.kind === 'ok') {
        pushAudit('approve_invoice', `اعتماد صرف فاتورة ${match.invoiceNo}`, match.invoiceNo)
      } else if (match.kind === 'icv') {
        pushAudit('icv_alert', `تنبيه ICV على فاتورة ${match.invoiceNo}`, match.invoiceNo)
      } else {
        pushAudit('block_invoice', `إيقاف صرف فاتورة ${match.invoiceNo}`, match.invoiceNo)
      }
    },
    [pushAudit],
  )

  const addTender = useCallback((tender: Tender) => {
    setTenders((current) => (current.some((item) => item.id === tender.id) ? current : [tender, ...current]))
  }, [])

  const toggleTracked = useCallback(
    (id: string) => {
      setTrackedIds((ids) => {
        const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id]
        const adding = !ids.includes(id)
        if (adding) {
          const t = tenders.find((x) => x.id === id)
          pushAudit('track_tender', `متابعة مناقصة: ${t?.title ?? id}`, id)
        }
        return next
      })
    },
    [pushAudit, tenders],
  )

  const setDecisionDone = useCallback(
    (id: string, done: boolean) => {
      setDecisionDoneState((prev) => ({ ...prev, [id]: done }))
      if (done) pushAudit('decision_check', `تعليم قرار اليوم: ${id}`, id)
    },
    [pushAudit],
  )

  const setTolerance = useCallback((n: number) => setToleranceState(n), [])

  const setSupplierRating = useCallback((id: string, rating: number) => {
    setRatings((prev) => ({ ...prev, [id]: rating }))
  }, [])

  const pushExtract = useCallback((record: ExtractionRecord) => {
    setExtractHistory((prev) => [record, ...prev].slice(0, 20))
  }, [])

  const getDocChecks = useCallback(
    (tenderId: string) => docChecks[tenderId] ?? {},
    [docChecks],
  )

  const setDocCheck = useCallback((tenderId: string, doc: string, checked: boolean) => {
    setDocChecks((prev) => ({
      ...prev,
      [tenderId]: { ...(prev[tenderId] ?? {}), [doc]: checked },
    }))
  }, [])

  const markNotifRead = useCallback((id: string) => {
    setNotifReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const markAllNotifsRead = useCallback(() => {
    setNotifReadIds(notifications.map((n) => n.id))
  }, [notifications])

  const value = useMemo(
    () => ({
      tenders,
      suppliers,
      invoices,
      icv,
      trackedIds,
      decisionDone,
      tolerance,
      extractHistory,
      auditLog,
      notifications,
      unreadCount,
      notifReadIds,
      upsertInvoice,
      addTender,
      toggleTracked,
      setDecisionDone,
      setTolerance,
      setSupplierRating,
      pushExtract,
      getDocChecks,
      setDocCheck,
      pushAudit,
      markNotifRead,
      markAllNotifsRead,
    }),
    [
      tenders,
      suppliers,
      invoices,
      icv,
      trackedIds,
      decisionDone,
      tolerance,
      extractHistory,
      auditLog,
      notifications,
      unreadCount,
      notifReadIds,
      upsertInvoice,
      addTender,
      toggleTracked,
      setDecisionDone,
      setTolerance,
      setSupplierRating,
      pushExtract,
      getDocChecks,
      setDocCheck,
      pushAudit,
      markNotifRead,
      markAllNotifsRead,
    ],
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
