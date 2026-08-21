import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { BrainCircuit, FileUp, LoaderCircle } from 'lucide-react'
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
  const { addTender, extractHistory, pushExtract } = useSkillsData()
  const [text, setText] = useState(sampleText)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tender, setTender] = useState<Tender | null>(null)
  const [fileLabel, setFileLabel] = useState<string | null>(null)

  function runExtract(source: 'text' | 'file', payload: string, fileName?: string) {
    setBusy(true)
    setError(null)
    setTender(null)
    window.setTimeout(() => {
      try {
        const result = extractTenderFromText(payload)
        setTender(result.tender)
        addTender(result.tender)
        pushExtract({
          id: `${Date.now()}`,
          at: new Date().toISOString(),
          title: result.tender.title,
          source,
        })
        if (fileName) setFileLabel(fileName)
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : 'تعذر استخراج المناقصة')
      } finally {
        setBusy(false)
      }
    }, source === 'file' ? 900 : 0)
  }

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    runExtract('text', text)
  }

  function onFile(file: File | undefined) {
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : ''
      // MVP: إن كان PDF/صورة نستخدم نص العينة + اسم الملف كإشارة؛ النص يُستخرج محلياً
      const payload =
        file.type.startsWith('text') || file.name.endsWith('.txt')
          ? raw || text
          : `${sampleText}\n\n[ملف مرفق: ${file.name}]`
      runExtract('file', payload, file.name)
    }
    if (file.type.startsWith('text') || file.name.endsWith('.txt')) {
      reader.readAsText(file)
    } else {
      // محاكاة OCR للماسح — نمرّر العينة فوراً
      runExtract('file', `${sampleText}\n\n[مسح ضوئي: ${file.name}]`, file.name)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">استخراج النص</p>
        <h2 className="siraj-h1 mt-1">تحويل كراسة الشروط إلى ملخص</h2>
        <p className="mt-2 max-w-2xl text-muted">
          ألصق نصاً أو ارفع صورة/PDF ماسوحاً. السجل يحفظ آخر العمليات داخل المتصفح.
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
            rows={12}
            className="mt-2 w-full border border-line bg-sand/40 p-3 text-sm leading-7"
          />
          <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 border border-dashed border-line bg-sand-100/50 px-4 py-6 text-sm">
            <FileUp size={16} className="text-forest" />
            رفع صورة أو PDF ماسوح
            <input
              type="file"
              accept="image/*,application/pdf,.txt"
              className="sr-only"
              onChange={(e) => onFile(e.target.files?.[0])}
            />
          </label>
          {fileLabel ? <p className="mt-2 text-xs text-muted">آخر ملف: {fileLabel}</p> : null}
          <button
            type="submit"
            disabled={busy || !text.trim()}
            className="mt-4 inline-flex items-center gap-2 bg-forest px-4 py-2.5 text-sm font-semibold text-paper disabled:opacity-60"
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
                {(tender.requiredMaterials ?? []).map((m) => (
                  <li key={m.name}>
                    • {m.name} {m.qty ? `(${m.qty} ${m.unit ?? ''})` : ''}
                  </li>
                ))}
              </ul>
              <Link to={`/tenders/${tender.id}`} className="inline-block font-semibold text-forest">
                افتح التفاصيل ←
              </Link>
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">النتيجة تظهر هنا بعد الاستخراج.</p>
          )}
        </Card>
      </form>

      <Card className="p-5">
        <h3 className="font-bold">سجل عمليات الاستخراج</h3>
        {extractHistory.length === 0 ? (
          <p className="mt-2 text-sm text-muted">لا عمليات سابقة بعد.</p>
        ) : (
          <ul className="mt-3 divide-y divide-line">
            {extractHistory.map((row) => (
              <li key={row.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm">
                <span className="font-medium">{row.title}</span>
                <span className="text-xs text-muted">
                  {row.source === 'file' ? 'ملف' : 'نص'} ·{' '}
                  {new Date(row.at).toLocaleString('ar-OM')}
                </span>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  )
}
