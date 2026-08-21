import { useState } from 'react'
import { Mail, MessageCircle, Phone } from 'lucide-react'
import type { Tender } from '../types'
import { channelLabel, sendAlert, type AlertChannel } from '../lib/alerts'
import { useSkillsData } from '../lib/useSkillsData'

export function AlertChannels({ tender }: { tender: Tender }) {
  const { pushAudit } = useSkillsData()
  const [busy, setBusy] = useState<AlertChannel | null>(null)
  const [msg, setMsg] = useState<string | null>(null)

  async function send(channel: AlertChannel) {
    setBusy(channel)
    setMsg(null)
    try {
      const result = await sendAlert(channel, tender)
      pushAudit(
        'send_alert',
        `تنبيه عبر ${channelLabel[channel]}: ${tender.title}`,
        tender.id,
      )
      setMsg(result.detail + (result.mock ? ' (محاكاة MVP)' : ''))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-muted">قنوات التنبيه — واتساب فعّال · بريد وSMS جاهزان للتفعيل</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          disabled={busy !== null}
          onClick={() => send('whatsapp')}
          className="inline-flex items-center gap-2 bg-[#128C7E] px-3 py-2 text-sm font-semibold text-white disabled:opacity-60"
        >
          <Phone size={15} />
          {busy === 'whatsapp' ? '…' : 'واتساب'}
        </button>
        <button
          type="button"
          disabled={busy !== null}
          onClick={() => send('email')}
          className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 text-sm font-semibold hover:bg-sand-100 disabled:opacity-60"
        >
          <Mail size={15} />
          {busy === 'email' ? '…' : 'بريد'}
        </button>
        <button
          type="button"
          disabled={busy !== null}
          onClick={() => send('sms')}
          className="inline-flex items-center gap-2 border border-line bg-paper px-3 py-2 text-sm font-semibold hover:bg-sand-100 disabled:opacity-60"
        >
          <MessageCircle size={15} />
          {busy === 'sms' ? '…' : 'SMS'}
        </button>
      </div>
      {msg ? <p className="text-sm text-ok">{msg}</p> : null}
    </div>
  )
}

/** توافق مع الاستيرادات القديمة */
export function SendWhatsAppButton({ tender }: { tender: Tender }) {
  return <AlertChannels tender={tender} />
}
