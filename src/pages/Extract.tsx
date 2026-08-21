import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BrainCircuit, LoaderCircle } from 'lucide-react'
import { tenders } from '../data'
import { Card } from '../components/Layout'
import { extractTenderFromText } from '../lib/skills'
import { useSkillsData } from '../lib/useSkillsData'
import type { Tender } from '../types'

const sampleText =
  tenders[0]?.sourceText ??
  `مناقصة رقم 2026/1620/و ص/م ع خ ص و م-17
بناء غرفة الاجتماعات — وزارة الصحة`

export function Extract() {
  const { addTender } = useSkillsData()
  const [text, setText] = useState(sampleText)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tender, setTender] = useState<Tender | null>(null)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setBusy(true)
    setError(null)
    setTender(null)
    try {
      const result = extractTenderFromText(text)
      setTender(result.tender)
      addTender(result.tender)
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'تعذر استخراج المناقصة')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">استخراج النص</p>
        <h2 className="mt-1 text-3xl font-bold">تحويل كراسة الشروط إلى ملخص</h2>
        <p className="mt-2 max-w-2xl text-muted">
          ألصق نص الإعلان. الاستخراج يتم داخل المتصفح مباشرة بدون قاعدة بيانات أو سحابة.
        </p>
      </div>

      <form onSubmit={onSubmit} className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <label className="text-sm font-semibold" htmlFor="tender-text">
            نص المناقصة
          </label>
          <textarea
            id="tender-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={16}
            className="mt-2 w-full rounded-xl border border-line bg-sand/40 p-3 text-sm leading-7"
          />
          <button
            type="submit"
            disabled={busy || !text.trim()}
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-paper disabled:opacity-60"
          >
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : <BrainCircuit size={16} />}
            {busy ? 'جاري الاستخراج…' : 'استخراج الملخص'}
          </button>
        </Card>

        <Card className="p-5">
          <h3 className="font-bold">النتيجة</h3>
          {error ? <p className="mt-3 text-sm text-alert">{error}</p> : null}
          {tender ? (
            <div className="mt-3 space-y-3 text-sm">
              <p className="text-lg font-semibold">{tender.title}</p>
              <p className="text-muted">
                {tender.authority} · ICV {tender.icvRequired ?? '—'}%
              </p>
              <p className="font-medium">المواد المطلوبة</p>
              <ul className="space-y-1 text-muted">
                {(tender.requiredMaterials ?? []).map((item) => (
                  <li key={item.name}>
                    • {item.name}
                    {item.qty ? ` — ${item.qty}` : ''} {item.unit ?? ''}
                  </li>
                ))}
              </ul>
              <Link to={`/tenders/${tender.id}`} className="inline-block font-semibold text-forest">
                فتح السجل
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">بعد الضغط يظهر الملخص والمواد في هذه اللوحة.</p>
          )}
        </Card>
      </form>
    </div>
  )
}
