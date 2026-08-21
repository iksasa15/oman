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
