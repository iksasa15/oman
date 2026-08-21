# أيام 3–4: الواجهات وتنبيه واتساب

## تفعيل CallmeBot (مجاني)

1. أضف رقم البوت `+34 644 33 66 63` لجهات الاتصال.
2. أرسل له من واتساب: `I allow callmebot to send me messages`
3. انتظر رسالة فيها `APIKEY`.
4. في [أسرار دوال majan-ai](https://supabase.com/dashboard/project/mzhkdvjhfsmszopmclot/settings/functions) أضف:
   - `CALLMEBOT_PHONE` مثل `+9689XXXXXXX`
   - `CALLMEBOT_APIKEY` المفتاح الذي وصلك
   - `MAJAN_WEBHOOK_SECRET` (موجود في `.env.local`)

## Make.com — نهاية سير المناقصات

بعد وحدة استخراج JSON، أضف وحدة **HTTP → Make a request**:

- Method: `GET`
- URL:

```
https://api.callmebot.com/whatsapp.php?source=make&phone={{CALLMEBOT_PHONE}}&apikey={{CALLMEBOT_APIKEY}}&text={{رسالة واتساب}}
```

أو استدعِ دالة النظام مباشرة (موصى به لأنها تصيغ الرسالة):

- Method: `POST`
- URL: `https://mzhkdvjhfsmszopmclot.supabase.co/functions/v1/notify-whatsapp`
- Headers: `Content-Type: application/json` · `x-majan-secret` · `apikey`
- Body:

```json
{
  "tender": {
    "title": "{{title}}",
    "authority": "{{authority}}",
    "city": "{{city}}",
    "platform": "{{platform}}",
    "valueOmr": "{{value_omr}}",
    "deadline": "{{deadline}}",
    "icvRequired": "{{icv_required}}",
    "summary": ["{{summary}}"],
    "requiredMaterials": []
  }
}
```

لا تُرسل التنبيه إلا إذا كانت المناقصة إنشائية ومناسبة للدرجة الثانية.

## شكل الرسالة

الرسالة تصل بأقسام واضحة:

- عنوان الفرصة
- القيمة وآخر موعد وICV
- ملخص كراسة الشروط
- المواد المطلوبة
- دعوة لتحريك التسعير اليوم
