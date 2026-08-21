import { company } from '../data'
import { extractTenderLocally } from './localExtract'
import type { Tender } from '../types'

export function isFit(tender: Tender) {
  return tender.gradeMin <= company.grade && company.grade <= tender.gradeMax
}

export function extractTenderFromText(text: string) {
  return { tender: extractTenderLocally(text), source: 'local' as const }
}
