import { company, tenders } from '../data'
import type { RequiredMaterial, Tender } from '../types'

function num(match: string | null | undefined) {
  if (!match) return null
  const cleaned = match.replace(/,/g, '').replace(/٬/g, '')
  const value = Number(cleaned)
  return Number.isFinite(value) ? value : null
}

function grab(text: string, pattern: RegExp) {
  return text.match(pattern)?.[1]?.trim() || null
}

function materialsFrom(text: string): RequiredMaterial[] {
  const found: RequiredMaterial[] = []
  const patterns: { name: string; re: RegExp; unit: string }[] = [
    { name: 'حديد تسليح', re: /(\d[\d,]*)\s*طن(?:اً)?\s*حديد/g, unit: 'طن' },
    { name: 'إسمنت بورتلاند', re: /(\d[\d,]*)\s*طن(?:اً)?\s*إسمنت/g, unit: 'طن' },
    { name: 'رمل مغسول', re: /(\d[\d,]*)\s*م[³3]\s*رمل/g, unit: 'م³' },
    { name: 'أسفلت', re: /(\d[\d,]*)\s*طن(?:اً)?\s*أسفلت/g, unit: 'طن' },
    { name: 'إنترلوك', re: /(\d[\d,]*)\s*م[²2]\s*إنترلوك/g, unit: 'م²' },
    { name: 'بلوك إسمنتي', re: /(\d[\d,]*)\s*بلوك/g, unit: 'حبة' },
  ]
  for (const item of patterns) {
    const match = item.re.exec(text)
    if (match) found.push({ name: item.name, qty: num(match[1]), unit: item.unit })
  }
  return found
}

export function extractTenderLocally(text: string): Tender {
  const seeded = tenders.find(
    (tender) =>
      text.includes(tender.id) ||
      text.includes(tender.title.slice(0, 18)) ||
      (tender.sourceText ? text.includes(tender.sourceText.slice(0, 40)) : false),
  )
  if (seeded) return seeded

  const title =
    grab(text, /اسم المناقصة[:：]\s*(.+)/) ||
    grab(text, /العنوان بالعربية[:：]\s*(.+)/) ||
    grab(text, /بناء[^\n]{4,40}/) ||
    'مناقصة مستخرجة للبروفة'
  const authority = grab(text, /الجهة[:：]\s*(.+)/)
  const deadlineRaw = grab(text, /آخر موعد[^:\n]*[:：]?\s*(\d{2}-\d{2}-\d{4}|\d{4}-\d{2}-\d{2})/)
  const deadline = deadlineRaw?.includes('-')
    ? deadlineRaw.length === 10 && deadlineRaw[2] === '-'
      ? `${deadlineRaw.slice(6, 10)}-${deadlineRaw.slice(3, 5)}-${deadlineRaw.slice(0, 2)}`
      : deadlineRaw
    : ''
  const gradeMin = num(grab(text, /الثانية|\[الثانية/) ? '2' : grab(text, /الأولى/) ? '1' : '2') ?? 2
  const gradeMax = /الثالثة/.test(text) ? 3 : /الثانية/.test(text) ? 2 : gradeMin
  const icv = num(grab(text, /ICV[^\d]{0,12}(\d{2})/) || grab(text, /(\d{2})\s*%/))
  const value = num(grab(text, /(\d[\d,]*)\s*(?:ألف|ر\.ع|ريال)/))

  const tender: Tender = {
    id: grab(text, /رقم المناقصة[:：]\s*(\S+)/)?.replace(/\s/g, '-') || `LOCAL-${Date.now()}`,
    title,
    authority: authority ?? '',
    platform: 'إسناد — استخراج محلي للبروفة',
    city: grab(text, /الموقع[:：]\s*(.+)/) || grab(text, /ولاية\s+(\S+)/) || 'مسقط',
    category: /توريدات/.test(text) ? 'توريدات' : /طرق|سريع|أسفلت/.test(text) ? 'طرق' : 'مقاولات عمرانية وصيانة',
    gradeMin,
    gradeMax: gradeMax || gradeMin,
    valueOmr: value ?? 0,
    deadline,
    durationMonths: num(grab(text, /(\d+)\s*شهر/)) ?? 0,
    bondPercent: num(grab(text, /الضمان[^%\d]*(\d+)/)) ?? 1,
    status: 'new',
    icvRequired: icv,
    requiredMaterials: materialsFrom(text),
    summary: text
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 18)
      .slice(0, 4),
    conditions: ['استخراج محلي للبروفة — السحابة غير متصلة.', 'يُراجع النص الكامل قبل التقديم.'],
    sourceText: text,
  }
  tender.status = tender.gradeMin <= company.grade && company.grade <= tender.gradeMax ? 'fit' : 'unfit'
  return tender
}
