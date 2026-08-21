import { Link } from 'react-router-dom'
import { CheckCircle2, ClipboardCheck } from 'lucide-react'
import { tenders } from '../data'
import { isFit } from '../lib/skills'
import { Card } from '../components/Layout'

const steps = [
  {
    who: 'المبرمجة + المسوّقة',
    title: 'مسح المناقصات',
    to: '/tenders',
    action: 'اضغط «مسح المنصات الآن» ثم افتح مناقصة مناسبة وكراسة الشروط.',
  },
  {
    who: 'المبرمجة',
    title: 'تنبيه واتساب + التلخيص',
    to: '/',
    action: 'من لوحة التحكم اضغط «أرسل للتنبيه». تصل الرسالة والملخص إلى الهاتف خلال ثوانٍ.',
  },
  {
    who: 'المبرمجة + المسوّقة',
    title: 'رفع الفواتير الوهمية',
    to: '/guardian',
    action: 'افحص الفواتير الثلاث: أخضر مطابق، أحمر +5 ر.ع، ذهبي ICV منتهية.',
  },
  {
    who: 'المسوّقة',
    title: 'عداد ICV',
    to: '/icv',
    action: 'أكّدي ظهور تنبيه المدير على شهادة مسقط ستيل المنتهية.',
  },
  {
    who: 'المبرمجة',
    title: 'استخراج النص',
    to: '/extract',
    action: 'اضغط استخراج على نص إسناد الجاهز. يجب أن تظهر المواد وICV في ثوانٍ.',
  },
  {
    who: 'الجميع',
    title: 'توقيع اتفاقية السرية',
    to: '/nda',
    action: 'اطبعوا الاتفاقية، وقّعوا مع موظفة التسويق، ثم ابدؤوا التحضير النفسي للاجتماع.',
  },
]

export function Rehearsal() {
  const fitCount = tenders.filter(isFit).length

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">يوم 6 — البروفة الشاملة</p>
        <h2 className="mt-1 text-3xl font-bold">لوحة البروفة المشتركة</h2>
        <p className="mt-2 max-w-2xl text-muted">
          هذه هي لوحة العمل المشتركة بدل Retool. تمرّون عليها بالترتيب: مناقصات، واتساب، فواتير،
          ICV، استخراج، ثم NDA. كل زر يجب أن يستجيب في ثوانٍ.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-muted">مناقصات التجربة</p>
          <p className="mt-1 text-2xl font-bold">{tenders.length}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">مناسبة لـ Skills</p>
          <p className="mt-1 text-2xl font-bold text-ok">{fitCount}</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-muted">فواتير PDF</p>
          <p className="mt-1 text-2xl font-bold">3</p>
        </Card>
      </div>

      <ol className="grid gap-3">
        {steps.map((step, index) => (
          <Card key={step.title} className="p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs text-muted">
                  خطوة {index + 1} · {step.who}
                </p>
                <h3 className="mt-1 flex items-center gap-2 font-bold">
                  <ClipboardCheck size={18} className="text-forest" />
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted">{step.action}</p>
              </div>
              <Link
                to={step.to}
                className="rounded-xl bg-forest px-4 py-2 text-sm font-semibold text-paper"
              >
                ابدأ
              </Link>
            </div>
          </Card>
        ))}
      </ol>

      <p className="flex items-center gap-2 text-sm text-ok">
        <CheckCircle2 size={16} />
        بعد إنهاء الخطوات الست، البروفة جاهزة للاجتماع.
      </p>
    </div>
  )
}
