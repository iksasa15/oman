import { createClient } from 'npm:@supabase/supabase-js@2'

const TENDER_EXTRACT_PROMPT = `أنت محلل مناقصات إنشاءات في سلطنة عُمان لصالح شركة Skills للمقاولات (تصنيف: الدرجة الثانية — إنشاءات عامة).

استخرج من نص كراسة الشروط أو إعلان المناقصة البيانات التالية بدقة، وأعد JSON فقط بدون أي نص خارجي.

القواعد:
- إن لم تجد قيمة فضعها null.
- المواد المطلوبة: كل مادة إنشائية مذكورة (حديد، إسمنت، رمل، حصى، أسفلت، بلوك، خشب، إلخ) مع الكمية والوحدة إن وُجدت.
- icv_required: نسبة القيمة المحلية المضافة المستهدفة كرقم فقط (مثال 35 تعني 35%).
- grade_min و grade_max: درجة التصنيف المطلوبة من مجلس المناقصات.
- value_omr: القيمة التقديرية بالريال العماني كرقم.
- deadline: تاريخ بصيغة YYYY-MM-DD.
- summary: 3 إلى 5 جمل عربية تلخص النطاق.
- conditions: الشروط الحاكمة (ضمان، مدة، خبرة، غرامات).
- إذا لم تكن المناقصة إنشائية/مدنية/طرق/صيانة مباني: ضع "category": "غير إنشائية".

صيغة JSON:
{
  "title": "string",
  "authority": "string|null",
  "platform": "string|null",
  "city": "string|null",
  "category": "string|null",
  "grade_min": number|null,
  "grade_max": number|null,
  "value_omr": number|null,
  "deadline": "YYYY-MM-DD|null",
  "duration_months": number|null,
  "bond_percent": number|null,
  "icv_required": number|null,
  "required_materials": [{"name": "string", "qty": number|null, "unit": "string|null"}],
  "summary": ["string"],
  "conditions": ["string"]
}`

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers':
    'authorization, x-client-info, apikey, content-type, x-majan-secret',
}

type Extracted = {
  title?: string
  authority?: string | null
  platform?: string | null
  city?: string | null
  category?: string | null
  grade_min?: number | null
  grade_max?: number | null
  value_omr?: number | null
  deadline?: string | null
  duration_months?: number | null
  bond_percent?: number | null
  icv_required?: number | null
  required_materials?: unknown
  summary?: string[]
  conditions?: string[]
}

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...cors, 'Content-Type': 'application/json' },
  })
}

function parseModelJson(raw: string): Extracted {
  const trimmed = raw.trim().replace(/^```json\s*|\s*```$/g, '')
  return JSON.parse(trimmed) as Extracted
}

type AlertTender = {
  title?: string
  authority?: string
  city?: string
  platform?: string
  valueOmr?: number
  deadline?: string
  icvRequired?: number | null
  summary?: string[]
  requiredMaterials?: Array<{ name?: string; qty?: number; unit?: string }>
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
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: cors })
  }

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const secret = Deno.env.get('MAJAN_WEBHOOK_SECRET')
  const provided = req.headers.get('x-majan-secret')
  if (!secret || provided !== secret) {
    return json({ error: 'Unauthorized webhook' }, 401)
  }

  const groqKey = Deno.env.get('GROQ_API_KEY')
  if (!groqKey) {
    return json(
      {
        error:
          'GROQ_API_KEY غير موجود. أضفه من لوحة Supabase → Edge Functions → Secrets.',
      },
      503,
    )
  }

  const payload = (await req.json()) as { text?: string }
  const text = payload.text?.trim()
  if (!text) return json({ error: 'text is required' }, 400)

  const groqResponse = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${groqKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      temperature: 0,
      response_format: { type: 'json_object' },
      messages: [
        { role: 'system', content: TENDER_EXTRACT_PROMPT },
        { role: 'user', content: text },
      ],
    }),
  })

  if (!groqResponse.ok) {
    const detail = await groqResponse.text()
    return json({ error: 'Groq request failed', detail }, 502)
  }

  const groqJson = (await groqResponse.json()) as {
    choices?: Array<{ message?: { content?: string } }>
  }
  const content = groqJson.choices?.[0]?.message?.content
  if (!content) return json({ error: 'Empty model response' }, 502)

  let extracted: Extracted
  try {
    extracted = parseModelJson(content)
  } catch {
    return json({ error: 'Model did not return valid JSON', raw: content }, 502)
  }

  const gradeMin = extracted.grade_min ?? 0
  const gradeMax = extracted.grade_max ?? 99
  const companyGrade = 2
  const construction = extracted.category !== 'غير إنشائية'
  const fit = construction && gradeMin <= companyGrade && companyGrade <= gradeMax

  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  )

  const externalId = `AI-${Date.now()}`
  const { data, error } = await supabase
    .from('tenders')
    .insert({
      external_id: externalId,
      title: extracted.title ?? 'مناقصة بدون عنوان',
      authority: extracted.authority,
      platform: extracted.platform,
      city: extracted.city,
      category: extracted.category,
      grade_min: extracted.grade_min,
      grade_max: extracted.grade_max,
      value_omr: extracted.value_omr,
      deadline: extracted.deadline,
      duration_months: extracted.duration_months,
      bond_percent: extracted.bond_percent,
      status: fit ? 'fit' : 'unfit',
      icv_required: extracted.icv_required,
      required_materials: extracted.required_materials ?? [],
      summary: extracted.summary ?? [],
      conditions: extracted.conditions ?? [],
      source_text: text,
      extracted_json: extracted,
    })
    .select('*')
    .single()

  if (error) return json({ error: error.message }, 500)

  let whatsapp: { sent: boolean; reason: string } | null = null
  if (fit) {
    const message = formatAlert({
      title: data.title,
      authority: data.authority ?? '',
      city: data.city ?? '',
      platform: data.platform ?? '',
      valueOmr: Number(data.value_omr ?? 0),
      deadline: data.deadline ?? '',
      icvRequired: data.icv_required === null ? null : Number(data.icv_required),
      summary: data.summary ?? [],
      requiredMaterials: Array.isArray(data.required_materials)
        ? (data.required_materials as Array<{ name?: string; qty?: number; unit?: string }>)
        : [],
    })
    whatsapp = await sendCallmeBot(message)
  }

  return json({
    ok: true,
    tender: {
      id: data.external_id ?? String(data.id),
      title: data.title,
      authority: data.authority ?? '',
      platform: data.platform ?? '',
      city: data.city ?? '',
      category: data.category ?? '',
      gradeMin: data.grade_min ?? 0,
      gradeMax: data.grade_max ?? 0,
      valueOmr: Number(data.value_omr ?? 0),
      deadline: data.deadline ?? '',
      durationMonths: data.duration_months ?? 0,
      bondPercent: Number(data.bond_percent ?? 0),
      status: data.status,
      summary: data.summary ?? [],
      conditions: data.conditions ?? [],
      icvRequired: data.icv_required === null ? null : Number(data.icv_required),
      requiredMaterials: data.required_materials,
    },
    whatsapp,
  })
})
