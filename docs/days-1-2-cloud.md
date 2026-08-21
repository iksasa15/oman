# أيام 1–2: التأسيس السحابي

## Groq (مجاني)

1. افتح [console.groq.com](https://console.groq.com) وأنشئ حساباً.
2. أنشئ مفتاح API.
3. في لوحة Supabase للمشروع `majan-ai`:
   - Project Settings → Edge Functions → Secrets
   - أضف:
     - `GROQ_API_KEY` = مفتاح Groq
     - `MAJAN_WEBHOOK_SECRET` = نفس القيمة في `.env.local`

النموذج: `llama-3.3-70b-versatile` (Llama 3.3 70B على الطبقة المجانية).

## Make.com — سير العمل

1. أنشئ سيناريو جديد.
2. الوحدة 1: **Custom webhook** — انسخ عنوان الـ Webhook.
3. الوحدة 2: **HTTP → Make a request**

- URL: `https://mzhkdvjhfsmszopmclot.supabase.co/functions/v1/extract-tender`
- Method: `POST`
- Headers:
  - `Content-Type`: `application/json`
  - `apikey`: مفتاح anon من `.env.local`
  - `x-majan-secret`: سر الـ webhook
- Body:

```json
{
  "text": "{{1.text}}"
}
```

4. فعّل السيناريو.
5. أضف في النهاية وحدة CallmeBot حسب [`docs/days-3-4-whatsapp.md`](days-3-4-whatsapp.md).

الـ Edge Function تمرّر النص إلى Groq ثم تحفظ JSON في جدول `tenders`.

اختبار سريع من الطرفية بعد ضبط الأسرار:

```bash
curl -X POST https://mzhkdvjhfsmszopmclot.supabase.co/functions/v1/extract-tender \
  -H "Content-Type: application/json" \
  -H "apikey: $VITE_SUPABASE_ANON_KEY" \
  -H "x-majan-secret: $MAJAN_WEBHOOK_SECRET" \
  -d '{"text":"مناقصة إنشاء مبنى في مسقط، درجة ثانية، ICV 35%، حديد 100 طن"}'
```
