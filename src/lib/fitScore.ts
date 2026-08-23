import { company } from '../data'
import { daysLeft } from './format'
import type { Tender } from '../types'

/** درجة الملاءمة من 100 — محلية بدون سحابة */
export function fitScore(tender: Tender): number {
  const gradeOk = tender.gradeMin <= company.grade && company.grade <= tender.gradeMax
  const gradePts = gradeOk ? 45 : tender.gradeMin > company.grade ? 5 : 20

  const left = tender.deadline ? daysLeft(tender.deadline) : 90
  let deadlinePts = 10
  if (left < 0) deadlinePts = 0
  else if (left <= 7) deadlinePts = 35
  else if (left <= 21) deadlinePts = 30
  else if (left <= 45) deadlinePts = 22
  else deadlinePts = 14

  const materials = tender.requiredMaterials ?? []
  const known = ['حديد', 'إسمنت', 'رمل', 'أسفلت', 'بلوك', 'إنترلوك']
  const hits = materials.filter((m) => known.some((k) => m.name.includes(k))).length
  const materialPts = Math.min(20, hits * 7)

  return Math.min(100, Math.round(gradePts + deadlinePts + materialPts))
}

export function fitTone(score: number): 'ok' | 'gold' | 'alert' {
  if (score >= 70) return 'ok'
  if (score >= 45) return 'gold'
  return 'alert'
}

/** لون متدرّج أحمر → ذهبي → أخضر حسب الدرجة 0–100 */
export function fitScoreColor(score: number): string {
  const s = Math.max(0, Math.min(100, score))
  if (s >= 70) return '#1A7A55'
  if (s >= 45) return '#C5A059'
  return '#B3261E'
}

export function fitScoreSoftBg(score: number): string {
  const s = Math.max(0, Math.min(100, score))
  if (s >= 70) return '#E4F2EB'
  if (s >= 45) return '#F7F0E3'
  return '#FBEAE9'
}
