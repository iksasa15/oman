import { useState } from 'react'
import { MessageCircle, Phone } from 'lucide-react'
import type { Tender } from '../types'
import { whatsappAlert } from '../lib/whatsapp'
import { company } from '../data'

export function SendWhatsAppButton({ tender }: { tender: Tender }) {
  const [sent, setSent] = useState(false)
  const waHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(whatsappAlert(tender))}`

  function send() {
    window.open(waHref, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={send}
        className="inline-flex items-center gap-2 rounded-xl bg-[#128C7E] px-4 py-2.5 text-sm font-semibold text-white"
      >
        <Phone size={16} />
        {sent ? 'أُرسلت لهاتف المدير' : 'أرسل التنبيه عبر واتساب'}
      </button>
      <a
        href={waHref}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2.5 text-sm font-semibold hover:bg-sand"
      >
        <MessageCircle size={16} />
        فتح واتساب
      </a>
      {sent ? (
        <p className="w-full text-sm text-ok">فُتح واتساب بالتلخيص جاهزاً — اضغطي إرسال على الهاتف.</p>
      ) : null}
    </div>
  )
}
