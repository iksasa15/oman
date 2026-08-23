import type { Tender } from '../types'
import { alertPhone, openWhatsApp, whatsappAlert } from './whatsapp'

export type AlertChannel = 'whatsapp' | 'email' | 'sms'

export type AlertResult = {
  channel: AlertChannel
  ok: boolean
  detail: string
  mock: boolean
}

export function buildAlertBody(tender: Tender) {
  return whatsappAlert(tender)
}

/** قنوات التنبيه — واتساب إلى الرقم المشترك (أو رقم الشركة) */
export async function sendAlert(
  channel: AlertChannel,
  tender: Tender,
): Promise<AlertResult> {
  const body = buildAlertBody(tender)
  const phone = alertPhone()

  if (channel === 'whatsapp') {
    openWhatsApp(phone, body)
    return {
      channel,
      ok: true,
      detail: `فُتح واتساب إلى +${phone} بالتلخيص جاهزاً`,
      mock: false,
    }
  }

  await new Promise((r) => setTimeout(r, 600))

  if (channel === 'email') {
    return {
      channel,
      ok: true,
      detail: `محاكاة بريد إلى المدير@skills.om — الموضوع: فرصة ${tender.id}`,
      mock: true,
    }
  }

  return {
    channel,
    ok: true,
    detail: `محاكاة SMS إلى +${phone} — ${tender.title.slice(0, 40)}…`,
    mock: true,
  }
}

export const channelLabel: Record<AlertChannel, string> = {
  whatsapp: 'واتساب',
  email: 'بريد إلكتروني',
  sms: 'رسالة SMS',
}
