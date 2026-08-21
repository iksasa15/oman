const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-majan-secret',
}

type Material = { name?: string; qty?: number | null; unit?: string | null }

type AlertTender = {
  title?: string
  authority?: string
  city?: string
  platform?: string
  valueOmr?: number
  deadline?: string
  icvRequired?: number | null
  summary?: string[]
  requiredMaterials?: Material[]
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

function formatAlert(tender: AlertTender) {
  const materials = (tender.requiredMaterials ?? [])
    .slice(0, 5)
    .map((item) => `• ${item.name ?? ''}${item.qty ? ` — ${item.qty}` : ''}${item.unit ? ` ${item.unit}` : ''}`)
  const summary = (tender.summary ?? []).slice(0, 3).map((line) => `• ${line}`)
  const value = tender.valueOmr
    ? `${Number(tender.valueOmr).toLocaleString('ar-OM')} ر.ع`
    : '—'

  return [
    '🏗️ *مجـان AI — فرصة مناقصة*',
    '',
    '✅ مناسبة لتصنيف *Skills للمقاولات*',
    'الدرجة الثانية — إنشاءات عامة',
    '',
    '────────────',
    '📌 *المناقصة*',
    `*${tender.title ?? 'مناقصة'}*`,
    '',
    `🏛️ الجهة: ${tender.authority || '—'}`,
    `📍 الموقع: ${tender.city || '—'}`,
    `💰 القيمة التقديرية: *${value}*`,
    `⏰ آخر موعد: ${tender.deadline || '—'}`,
    `📂 المنصة: ${tender.platform || '—'}`,
    tender.icvRequired ? `🎯 ICV المطلوب: *${tender.icvRequired}%*` : null,
    '',
    '────────────',
    '📋 *ملخص كراسة الشروط*',
    ...(summary.length ? summary : ['• التفاصيل داخل النظام']),
    '',
    ...(materials.length ? ['🧱 *المواد المطلوبة*', ...materials, ''] : []),
    '────────────',
    '⚡ حرّك فريق التسعير اليوم — الباب يُغلق قريباً.',
    '🔒 سرّي | Skills للمقاولات',
  ]
    .filter((line): line is string => line !== null)
    .join('\n')
}

async function sendCallmeBot(text: string) {
  const phone = Deno.env.get('CALLMEBOT_PHONE')
  const apikey = Deno.env.get('CALLMEBOT_APIKEY')
  if (!phone || !apikey) {
    return { sent: false, reason: 'أضف CALLMEBOT_PHONE و CALLMEBOT_APIKEY في أسرار الدوال' }
  }

  const url = new URL('https://api.callmebot.com/whatsapp.php')
  url.searchParams.set('source', 'majan-ai')
  url.searchParams.set('phone', phone)
  url.searchParams.set('text', text)
  url.searchParams.set('apikey', apikey)

  const response = await fetch(url)
  const body = await response.text()
  if (!response.ok) {
    return { sent: false, reason: body.slice(0, 280) }
  }
  return { sent: true, reason: 'queued' }
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

  const secret = Deno.env.get('MAJAN_WEBHOOK_SECRET')
  const provided = req.headers.get('x-majan-secret')
  if (!secret || provided !== secret) {
    return json({ error: 'Unauthorized webhook' }, 401)
  }

  const payload = (await req.json()) as { text?: string; tender?: AlertTender }
  const text = payload.text?.trim() || (payload.tender ? formatAlert(payload.tender) : '')
  if (!text) return json({ error: 'text or tender is required' }, 400)

  const result = await sendCallmeBot(text)
  if (!result.sent) return json({ error: result.reason, sent: false }, 503)
  return json({ ok: true, sent: true })
})
