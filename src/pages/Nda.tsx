import { Card } from '../components/Layout'

export function Nda() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 print:max-w-none">
      <div className="flex flex-wrap items-end justify-between gap-3 print:hidden">
        <div>
          <p className="text-sm font-medium text-gold">يوم 6 — السرية</p>
          <h2 className="mt-1 text-3xl font-bold">اتفاقية عدم إفشاء (NDA)</h2>
          <p className="mt-2 text-muted">
            تُوقَّع مع موظفة التسويق قبل أي تحضير نفسي أو تسويقي لاجتماع العرض.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-paper"
        >
          طباعة / حفظ PDF
        </button>
      </div>

      <Card className="space-y-5 p-8 text-sm leading-8">
        <div className="text-center">
          <p className="text-xs tracking-[0.2em] text-gold">MAJAN AI</p>
          <h3 className="mt-1 text-2xl font-bold">اتفاقية سرية وعدم إفشاء معلومات</h3>
          <p className="text-muted">Skills للمقاولات · مجـان AI · مسقط، سلطنة عُمان</p>
          <p>التاريخ: 16 أغسطس 2026</p>
        </div>

        <p>
          أُبرمت هذه الاتفاقية بين <strong>شركة Skills للمقاولات</strong> (الطرف المفصح) وموظفة
          التسويق الموقّعة أدناه (الطرف المتلقي)، بخصوص نظام <strong>مجـان AI</strong> واجتماع
          العرض المرتبط به.
        </p>

        <h4 className="font-bold">1. المعلومات السرية</h4>
        <p>تشمل دون حصر:</p>
        <ul className="list-disc pr-5">
          <li>شاشات النظام، ملخصات كراسات الشروط، وتنبيهات واتساب.</li>
          <li>فواتير المواد، أوامر الشراء، إيصالات المستودع، ونسب ICV.</li>
          <li>أسماء الموردين، أرقام الهواتف، وأسرار الإرسال (CallmeBot / مفاتيح السحابة).</li>
          <li>خطة الاجتماع، الرسائل التسويقية، وأي بيانات عملاء أو مناقصات.</li>
        </ul>

        <h4 className="font-bold">2. الالتزامات</h4>
        <p>
          يلتزم الطرف المتلقي بعدم نسخ المعلومات أو مشاركتها مع أي طرف ثالث، وعدم استخدامها إلا
          للتحضير النفسي والتسويقي لاجتماع Skills. يُمنع التصوير العلني للشاشات التي تظهر أرقاماً
          أو شهادات ICV أو فواتير.
        </p>

        <h4 className="font-bold">3. المدة</h4>
        <p>تسري السرية من تاريخ التوقيع ولمدة سنتين، وتبقى على الأسرار التجارية بعد ذلك.</p>

        <h4 className="font-bold">4. الإرجاع</h4>
        <p>
          عند انتهاء المهمة تُحذف النسخ المحلية من العروض التجريبية ما لم يُطلب إبقاؤها داخل الشركة.
        </p>

        <h4 className="font-bold">5. القانون</h4>
        <p>تُفسَّر هذه الاتفاقية وفق قوانين سلطنة عُمان، ويكون الاختصاص لمحاكم مسقط.</p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          <div>
            <p className="font-bold">الطرف المفصح — Skills للمقاولات</p>
            <p>الاسم: ____________________________</p>
            <p>الصفة: ____________________________</p>
            <p>التوقيع: __________________________</p>
            <p>التاريخ: ____ / ____ / 2026</p>
          </div>
          <div>
            <p className="font-bold">الطرف المتلقي — موظفة التسويق</p>
            <p>الاسم: ____________________________</p>
            <p>الصفة: مسؤولة التسويق / التحضير للاجتماع</p>
            <p>التوقيع: __________________________</p>
            <p>التاريخ: ____ / ____ / 2026</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
