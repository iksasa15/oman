import type { Tender } from '../types'
import { whatsappAlert } from '../lib/whatsapp'

export function WhatsAppPreview({ tender }: { tender: Tender }) {
  return (
    <div className="mx-auto w-full max-w-sm">
      <div className="rounded-[28px] border border-[#075E54]/20 bg-[#0b141a] p-3 shadow-[0_18px_50px_rgba(11,20,26,0.25)]">
        <div className="mb-2 flex items-center justify-between px-2 text-[11px] text-white/60">
          <span>واتساب · المدير</span>
          <span>الآن</span>
        </div>
        <div className="rounded-2xl rounded-tl-sm bg-[#005c4b] px-3 py-3 text-[13px] leading-6 whitespace-pre-wrap text-white">
          {whatsappAlert(tender)}
        </div>
      </div>
    </div>
  )
}
