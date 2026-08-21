import type { Tender } from '../types'
import { company } from '../data'
import { daysLeft, formatDate, omr } from './format'

export function whatsappAlert(tender: Tender) {
  const materials = (tender.requiredMaterials ?? [])
    .slice(0, 5)
    .map((item) => {
      const qty = item.qty ? ` — ${item.qty}` : ''
      const unit = item.unit ? ` ${item.unit}` : ''
      return `• ${item.name}${qty}${unit}`
    })
  const summary = tender.summary.slice(0, 3).map((line) => `• ${line}`)
  const remaining = tender.deadline ? daysLeft(tender.deadline) : null

  return [
    '🏗️ *مجـان AI — فرصة مناقصة*',
    '',
    `✅ مناسبة لتصنيف *${company.name}*`,
    company.gradeLabel,
    '',
    '────────────',
    '📌 *المناقصة*',
    `*${tender.title}*`,
    '',
    `🏛️ الجهة: ${tender.authority || '—'}`,
    `📍 الموقع: ${tender.city || '—'}`,
    `💰 القيمة التقديرية: *${omr(tender.valueOmr)}*`,
    `⏰ آخر موعد: ${tender.deadline ? formatDate(tender.deadline) : '—'}`,
    remaining !== null ? `⏳ متبقٍ: *${remaining} يوماً*` : null,
    `📂 المنصة: ${tender.platform || '—'}`,
    tender.icvRequired
      ? `🎯 القيمة المحلية المضافة المطلوبة: *${tender.icvRequired}%*`
      : null,
    '',
    '────────────',
    '📋 *ملخص كراسة الشروط*',
    ...(summary.length ? summary : ['• التفاصيل داخل النظام']),
    '',
    ...(materials.length
      ? ['🧱 *المواد المطلوبة*', ...materials, '']
      : []),
    '────────────',
    '⚡ حرّك فريق التسعير اليوم — الباب يُغلق قريباً.',
    `🔒 سرّي | ${company.name}`,
  ]
    .filter((line): line is string => line !== null)
    .join('\n')
}

export function callmebotUrl(text: string, phone: string, apikey: string) {
  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('source', 'majan-ai')
  url.searchParams.set('phone', phone)
  url.searchParams.set('text', text)
  url.searchParams.set('apikey', apikey)
  return url.toString()
}
