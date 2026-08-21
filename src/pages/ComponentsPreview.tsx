import { useState } from 'react'
import { siraj } from '../theme/tokens'
import { Badge, Button, Card, Input, Select, Table, TBody, TD, TH, THead, Textarea, TR } from '../components/ui'

/** يوم 2 — كل مكوّنات نظام التصميم بحالاتها */
export function ComponentsPreview() {
  const [name, setName] = useState('')

  return (
    <div className="mx-auto max-w-4xl space-y-8" dir="rtl">
      <div>
        <p className="text-sm font-medium text-forest">يوم 2 · Design System Components</p>
        <h2 className="siraj-h1 mt-1">معاينة المكونات — سِراج</h2>
        <p className="mt-2 text-muted">
          Button · Badge (3 حالات) · Card (زاوية قص) · Input · Table — كلها RTL.
        </p>
      </div>

      {/* Card */}
      <section className="space-y-3">
        <h3 className="siraj-h3">Card</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Card className="p-5">
            <p className="font-semibold">بطاقة عادية</p>
            <p className="mt-1 text-sm text-muted">بدون قص — للمحتوى العام.</p>
          </Card>
          <Card className="p-5" cut>
            <p className="font-semibold">بطاقة بزاوية قص</p>
            <p className="mt-1 text-sm text-muted">للحالات والتنبيهات (`.siraj-cut`).</p>
          </Card>
        </div>
      </section>

      {/* Badge */}
      <Card className="space-y-3 p-5">
        <h3 className="siraj-h3">Badge — الحالات الثلاث</h3>
        <div className="flex flex-wrap gap-2">
          <Badge tone="ok">أخضر — مطابقة / اعتماد</Badge>
          <Badge tone="alert">أحمر — إيقاف صرف</Badge>
          <Badge tone="gold">ذهبي — تنبيه ICV</Badge>
          <Badge>افتراضي</Badge>
        </div>
      </Card>

      {/* Button */}
      <Card className="space-y-4 p-5">
        <h3 className="siraj-h3">Button</h3>
        <div className="flex flex-wrap gap-3">
          <Button tone="primary">اعتماد</Button>
          <Button tone="secondary">ثانوي</Button>
          <Button tone="gold" cut>
            تنبيه مدير
          </Button>
          <Button tone="alert">إيقاف</Button>
          <Button tone="ghost">شفاف</Button>
          <Button tone="primary" size="sm">
            صغير
          </Button>
          <Button tone="primary" size="lg">
            كبير
          </Button>
          <Button tone="primary" disabled>
            معطّل
          </Button>
        </div>
      </Card>

      {/* Input */}
      <Card className="space-y-4 p-5">
        <h3 className="siraj-h3">Input</h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            label="اسم المناقصة"
            placeholder="مثال: بناء غرفة اجتماعات"
            value={name}
            onChange={(e) => setName(e.target.value)}
            hint="حقل نص عادي"
          />
          <Input label="قيمة العطاء (ر.ع)" type="number" placeholder="0" defaultValue={125000} />
          <Select label="المدينة" defaultValue="مسقط">
            <option>مسقط</option>
            <option>صحار</option>
            <option>صلالة</option>
          </Select>
          <Input label="حقل بخطأ" error="هذا الحقل مطلوب" defaultValue="" />
          <div className="sm:col-span-2">
            <Textarea label="ملاحظات" placeholder="نص متعدد الأسطر…" rows={3} />
          </div>
        </div>
      </Card>

      {/* Table */}
      <section className="space-y-3">
        <h3 className="siraj-h3">Table</h3>
        <Table>
          <THead>
            <TR>
              <TH>المناقصة</TH>
              <TH>المدينة</TH>
              <TH money>القيمة</TH>
              <TH>الحالة</TH>
            </TR>
          </THead>
          <TBody>
            <TR>
              <TD>بناء غرفة الاجتماعات</TD>
              <TD>مسقط</TD>
              <TD money>185,000</TD>
              <TD>
                <Badge tone="ok">مناسبة</Badge>
              </TD>
            </TR>
            <TR>
              <TD>طريق مسقط السريع</TD>
              <TD>مسقط</TD>
              <TD money>2,400,000</TD>
              <TD>
                <Badge tone="alert">خارج التصنيف</Badge>
              </TD>
            </TR>
            <TR>
              <TD>توريد إسمنت — جامعة التقنية</TD>
              <TD>السيب</TD>
              <TD money>42,500</TD>
              <TD>
                <Badge tone="gold">ICV مطلوب</Badge>
              </TD>
            </TR>
          </TBody>
        </Table>
      </section>

      {/* Tokens swatch */}
      <Card className="p-5">
        <h3 className="siraj-h3 mb-3">عينات Tokens</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            [
              ['Emerald 900', siraj.brand.emerald900],
              ['Emerald 600', siraj.brand.emerald600],
              ['Gold 500', siraj.brand.gold500],
              ['Alert', siraj.semantic.alert],
            ] as const
          ).map(([label, color]) => (
            <div key={label} className="border border-line p-2 text-center text-xs">
              <div className="mb-2 h-8 w-full" style={{ background: color }} />
              <p className="font-medium">{label}</p>
              <p className="font-latin text-[10px] text-muted">{color}</p>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
