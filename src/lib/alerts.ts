import type { Tender } from '../types'
import { company } from '../data'
import { whatsappAlert } from './whatsapp'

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

/** قنوات التنبيه — واتساب حقيقي، بريد وSMS محاكاة ببنية جاهزة للتفعيل */
export async function sendAlert(
  channel: AlertChannel,
  tender: Tender,
): Promise<AlertResult> {
  const body = buildAlertBody(tender)

  if (channel === 'whatsapp') {
    const href = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(body)}`
    window.open(href, '_blank', 'noopener,noreferrer')
    return {
      channel,
      ok: true,
      detail: 'فُتح واتساب بالتلخيص جاهزاً',
      mock: false,
    }
  }

  // محاكاة إرسال — لاحقاً: Resend / Twilio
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
    detail: `محاكاة SMS إلى +${company.whatsapp} — ${tender.title.slice(0, 40)}…`,
    mock: true,
  }
}

export const channelLabel: Record<AlertChannel, string> = {
  whatsapp: 'واتساب',
  email: 'بريد إلكتروني',
  sms: 'رسالة SMS',
}
