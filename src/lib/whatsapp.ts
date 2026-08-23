import type { Tender } from '../types'
import { company } from '../data'
import { daysLeft, formatDate, omr } from './format'
import { isFit } from './skills'
import { fitScore } from './fitScore'

const LS_PHONE = 'majan-wa-phone'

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

/** تطبيع رقم عُماني/دولي إلى أرقام فقط مع مفتاح الدولة */
export function normalizeWhatsAppPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, '')
  if (!digits) return null
  if (digits.startsWith('00')) digits = digits.slice(2)
  if (digits.startsWith('0') && digits.length === 9) digits = `968${digits.slice(1)}`
  if (digits.length === 8 && digits.startsWith('9')) digits = `968${digits}`
  if (digits.length < 10 || digits.length > 15) return null
  return digits
}

export function getSubscribedWhatsAppPhone(): string | null {
  try {
    const stored = localStorage.getItem(LS_PHONE)?.replace(/\D/g, '')
    if (stored && stored.length >= 10) return stored
  } catch {
    /* ignore */
  }
  return null
}

export function setSubscribedWhatsAppPhone(phone: string | null) {
  if (!phone) {
    localStorage.removeItem(LS_PHONE)
    return
  }
  localStorage.setItem(LS_PHONE, phone)
}

/** رقم التنبيه: المشترك أولاً ثم إعداد الشركة */
export function alertPhone(): string {
  return getSubscribedWhatsAppPhone() ?? company.whatsapp
}

export function matchingTenders(tenders: Tender[]): Tender[] {
  return [...tenders.filter(isFit)].sort((a, b) => fitScore(b) - fitScore(a))
}

/** ملخص فوري لكل المناقصات المناسبة — يُرسل عند إدخال الرقم */
export function matchingTendersDigest(tenders: Tender[]): string {
  const fits = matchingTenders(tenders)
  if (!fits.length) {
    return [
      '🏗️ *مجـان AI*',
      '',
      `تم تفعيل تنبيهات واتساب لـ *${company.name}*`,
      company.gradeLabel,
      '',
      'لا توجد مناقصات مناسبة حالياً — سنُرسل فور ظهور فرصة تطابق درجتك.',
    ].join('\n')
  }

  const lines = [
    '🏗️ *مجـان AI — تنبيهات المناقصات*',
    '',
    `✅ تم تفعيل الإشعارات`,
    `🏢 ${company.name} · ${company.gradeLabel}`,
    `📦 *${fits.length}* مناقصة مناسبة لك الآن:`,
    '',
  ]

  for (const [i, t] of fits.slice(0, 8).entries()) {
    const left = t.deadline ? daysLeft(t.deadline) : null
    lines.push(
      `*${i + 1}. ${t.title}*`,
      `   🏛️ ${t.authority || '—'} · 📍 ${t.city || '—'}`,
      `   💰 ${omr(t.valueOmr)} · Fit ${fitScore(t)}%`,
      `   ⏰ ${t.deadline ? formatDate(t.deadline) : '—'}${left !== null ? ` (${left} يوم)` : ''}`,
      '',
    )
  }

  if (fits.length > 8) {
    lines.push(`… و${fits.length - 8} فرص أخرى داخل النظام`, '')
  }

  lines.push(
    '────────────',
    'ستصلك تنبيهات فورية لكل مناقصة جديدة تناسب درجتك.',
    `🔒 سرّي | ${company.product}`,
  )
  return lines.join('\n')
}

export function openWhatsApp(phone: string, text: string) {
  const href = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
  window.open(href, '_blank', 'noopener,noreferrer')
  return href
}

/**
 * حفظ الرقم وإرسال ملخص المناقصات المناسبة فوراً على واتساب
 */
export function subscribeWhatsAppAlerts(rawPhone: string, tenders: Tender[]) {
  const phone = normalizeWhatsAppPhone(rawPhone)
  if (!phone) {
    return { ok: false as const, error: 'أدخل رقماً صحيحاً (مثال: 9689XXXXXXX أو 9XXXXXXX)' }
  }
  setSubscribedWhatsAppPhone(phone)
  const fits = matchingTenders(tenders)
  const text = matchingTendersDigest(tenders)
  openWhatsApp(phone, text)
  return {
    ok: true as const,
    phone,
    fitCount: fits.length,
    detail:
      fits.length > 0
        ? `فُتح واتساب بـ ${fits.length} مناقصة مناسبة — اضغط إرسال`
        : 'فُتح واتساب بتأكيد التفعيل — لا فرص مناسبة حالياً',
  }
}

export function callmebotUrl(text: string, phone: string, apikey: string) {
  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('source', 'majan-ai')
  url.searchParams.set('phone', phone)
  url.searchParams.set('text', text)
  url.searchParams.set('apikey', apikey)
  return url.toString()
}
