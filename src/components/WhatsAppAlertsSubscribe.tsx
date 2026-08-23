import { useState } from 'react'
import { BellRing, CheckCircle2, MessageCircle, Phone } from 'lucide-react'
import { company } from '../data'
import { isFit } from '../lib/skills'
import {
  getSubscribedWhatsAppPhone,
  setSubscribedWhatsAppPhone,
  subscribeWhatsAppAlerts,
} from '../lib/whatsapp'
import { useSkillsData } from '../lib/useSkillsData'
import { Button, Card, Input } from './ui'

/** إدخال الرقم → إرسال فوري لمناقصات Fit على واتساب */
export function WhatsAppAlertsSubscribe() {
  const { tenders, pushAudit } = useSkillsData()
  const [phone, setPhone] = useState(
    () => getSubscribedWhatsAppPhone() ?? company.whatsapp,
  )
  const [subscribed, setSubscribed] = useState(() => Boolean(getSubscribedWhatsAppPhone()))
  const [busy, setBusy] = useState(false)
  const [msg, setMsg] = useState<string | null>(null)
  const [err, setErr] = useState<string | null>(null)

  const fitCount = tenders.filter(isFit).length

  function activate() {
    setBusy(true)
    setErr(null)
    setMsg(null)
    try {
      const result = subscribeWhatsAppAlerts(phone, tenders)
      if (!result.ok) {
        setErr(result.error)
        return
      }
      setPhone(result.phone)
      setSubscribed(true)
      setMsg(result.detail)
      pushAudit(
        'send_alert',
        `تفعيل تنبيهات واتساب +${result.phone} — ${result.fitCount} مناقصة مناسبة`,
        result.phone,
      )
    } finally {
      setBusy(false)
    }
  }

  function clear() {
    setSubscribedWhatsAppPhone(null)
    setSubscribed(false)
    setMsg(null)
    setErr(null)
    pushAudit('send_alert', 'إيقاف تنبيهات واتساب')
  }

  return (
    <Card className="min-w-0 border-gold/25 bg-gold-100/40 p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold text-forest">
            <BellRing size={16} className="text-gold" />
            تنبيهات واتساب للمناقصات المناسبة
          </p>
          <p className="mt-1 text-sm text-muted">
            أدخل رقمك — فور التفعيل يصلك ملخص الـ {fitCount} مناقصة المناسبة لدرجتك على واتساب.
          </p>
        </div>
        {subscribed ? (
          <span className="inline-flex items-center gap-1.5 border border-ok/30 bg-ok-soft px-2.5 py-1 text-xs font-semibold text-ok">
            <CheckCircle2 size={14} />
            مفعّل
          </span>
        ) : null}
      </div>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <Input
            label="رقم واتساب"
            type="tel"
            inputMode="tel"
            dir="ltr"
            className="font-latin text-left"
            placeholder="9689XXXXXXX أو 9XXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') activate()
            }}
            hint="عُمان: يبدأ بـ 968 أو 9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          <Button tone="primary" disabled={busy || !phone.trim()} onClick={activate}>
            <MessageCircle size={16} />
            {busy ? 'جاري…' : subscribed ? 'أرسل المناقصات الآن' : 'فعّل واستلم فوراً'}
          </Button>
          {subscribed ? (
            <Button tone="ghost" onClick={clear}>
              إيقاف
            </Button>
          ) : null}
        </div>
      </div>

      {err ? <p className="mt-3 text-sm text-alert">{err}</p> : null}
      {msg ? (
        <p className="mt-3 flex items-start gap-2 text-sm text-ok">
          <Phone size={15} className="mt-0.5 shrink-0" />
          {msg}
        </p>
      ) : null}
    </Card>
  )
}
