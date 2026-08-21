import { Card } from '../components/Layout'

export function Nda() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 print:max-w-none">
      <div className="flex flex-wrap items-end justify-between gap-3 print:hidden">
        <div>
          <p className="text-sm font-medium text-gold">سرية · سِراج</p>
          <h2 className="siraj-h1 mt-1">اتفاقية عدم إفشاء (NDA)</h2>
          <p className="mt-2 text-muted">
            تُوقَّع مع موظفة التسويق قبل أي تحضير نفسي أو تسويقي لاجتماع العرض.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="bg-forest px-4 py-2.5 text-sm font-semibold text-paper siraj-cut"
        >
          طباعة / حفظ PDF
        </button>
      </div>

      <Card cut className="space-y-5 border-gold/20 p-8 text-sm leading-8 shadow-[inset_0_0_0_1px_rgba(184,134,46,0.12)]">
        <div className="border-b border-line pb-5 text-center">
          <p className="font-latin text-[10px] tracking-[0.28em] text-gold">MAJAN AI · SIRAJ</p>
          <h3 className="siraj-h2 mt-2">اتفاقية سرية وعدم إفشاء معلومات</h3>
          <p className="mt-1 text-muted">Skills للمقاولات · مجـان AI · مسقط، سلطنة عُمان</p>
          <p className="mt-1">التاريخ: 21 أغسطس 2026</p>
        </div>

        <p>
          أُبرمت هذه الاتفاقية بين <strong>شركة Skills للمقاولات</strong> (الطرف المفصح) وموظفة
          التسويق الموقّعة أدناه (الطرف المتلقي)، بخصوص نظام <strong>مجـان AI</strong> واجتماع
          العرض المرتبط به.
        </p>

        <h4 className="font-bold text-forest">1. المعلومات السرية</h4>
        <p>تشمل دون حصر:</p>
        <ul className="list-disc pr-5">
          <li>شاشات النظام، ملخصات كراسات الشروط، وتنبيهات واتساب.</li>
          <li>فواتير المواد، أوامر الشراء، إيصالات المستودع، ونسب ICV.</li>
          <li>أسماء الموردين، أرقام الهواتف، وأسرار الإرسال.</li>
          <li>خطة الاجتماع، الرسائل التسويقية، وأي بيانات عملاء أو مناقصات.</li>
        </ul>

        <h4 className="font-bold text-forest">2. الالتزامات</h4>
        <p>
          يلتزم الطرف المتلقي بعدم نسخ المعلومات أو مشاركتها مع أي طرف ثالث، وعدم استخدامها إلا
          للتحضير النفسي والتسويقي لاجتماع Skills. يُمنع التصوير العلني للشاشات التي تظهر أرقاماً
          أو شهادات ICV أو فواتير.
        </p>

        <h4 className="font-bold text-forest">3. المدة</h4>
        <p>تسري السرية من تاريخ التوقيع ولمدة سنتين، وتبقى على الأسرار التجارية بعد ذلك.</p>

        <h4 className="font-bold text-forest">4. الإرجاع</h4>
        <p>
          عند انتهاء المهمة تُحذف النسخ المحلية من العروض التجريبية ما لم يُطلب إبقاؤها داخل الشركة.
        </p>

        <div className="mt-10 grid gap-10 sm:grid-cols-2">
          <div>
            <p className="font-semibold">الطرف المفصح</p>
            <p className="mt-8 border-t border-line pt-2 text-muted">التوقيع / الختم</p>
          </div>
          <div>
            <p className="font-semibold">الطرف المتلقي</p>
            <p className="mt-8 border-t border-line pt-2 text-muted">الاسم والتوقيع</p>
          </div>
        </div>
      </Card>
    </div>
  )
}
