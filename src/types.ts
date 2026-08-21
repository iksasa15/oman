export type TenderStatus = 'new' | 'fit' | 'unfit' | 'sent'

export type RequiredMaterial = {
  name: string
  qty: number | null
  unit: string | null
}

export type Tender = {
  id: string
  title: string
  authority: string
  platform: string
  city: string
  category: string
  gradeMin: number
  gradeMax: number
  valueOmr: number
  deadline: string
  durationMonths: number
  bondPercent: number
  status: TenderStatus
  summary: string[]
  conditions: string[]
  icvRequired: number | null
  requiredMaterials?: RequiredMaterial[]
  sourceText?: string
}

export type Supplier = {
  id: string
  name: string
  type: 'مواد' | 'باطن'
  city: string
  local: boolean
  sme: boolean
  icvCertified: boolean
  icvScore: number
  omanWorkforce: number
  category: string
  certificateId: string
  spendOmr?: number
  icvExpiresOn?: string | null
  rating?: number
  onTimePercent?: number
  deals?: number
  lastProject?: string
}

export type PricePoint = { month: string; steel: number; cement: number }

export type CalendarEvent = {
  id: string
  date: string
  title: string
  kind: 'tender' | 'icv' | 'delivery'
}

export type ExtractionRecord = {
  id: string
  at: string
  title: string
  source: 'text' | 'file'
}

export type AuditAction =
  | 'approve_invoice'
  | 'block_invoice'
  | 'icv_alert'
  | 'decision_check'
  | 'track_tender'
  | 'send_alert'
  | 'export_report'

export type AuditEntry = {
  id: string
  at: string
  actorId: string
  actorName: string
  roleLabel: string
  action: AuditAction
  summary: string
  ref?: string
}

export type AppNotification = {
  id: string
  kind: 'tender' | 'invoice' | 'icv'
  title: string
  href: string
  at: string
}

export type SpendLine = {
  id: string
  item: string
  supplierId: string
  amount: number
}

export type MatchKind = 'ok' | 'price' | 'qty' | 'icv'

export type InvoiceMatch = {
  invoiceNo: string
  vendor: string
  item: string
  invoiceQty: number
  invoicePrice: number
  poNo: string
  poQty: number
  poPrice: number
  grnNo: string
  grnQty: number
  kind: MatchKind
  note: string
  pdfUrl?: string
}
