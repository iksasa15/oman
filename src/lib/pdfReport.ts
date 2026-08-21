/**
 * pdfReport.ts — توليد تقارير PDF عبر طباعة HTML (MVP بدون jspdf)
 * يغطي: موجز الصباح · تقرير عطاء · تقرير أسبوعي · تقرير محاسب
 * لاحقاً يمكن استبدال المحرّك بـ jspdf / @react-pdf/renderer بنفس الواجهة.
 */

import { company, isIcvExpired, weeklyPulse } from '../data'
import { isFit } from './skills'
import { daysLeft, formatDate, omr } from './format'
import type { InvoiceMatch, RequiredMaterial, Supplier, Tender } from '../types'

export function printHtml(title: string, bodyHtml: string) {
  const win = window.open('', '_blank', 'noopener,noreferrer,width=900,height=700')
  if (!win) return
  win.document.write(`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"/>
<title>${title}</title>
<style>
  body{font-family:'IBM Plex Sans Arabic',Tahoma,sans-serif;padding:32px;color:#1C2321;line-height:1.7;font-size:14px}
  h1{font-size:22px;margin:0 0 8px} h2{font-size:16px;margin:20px 0 8px;color:#16694E}
  .meta{color:#4B5450;font-size:13px} table{width:100%;border-collapse:collapse;margin-top:12px}
  th,td{border:1px solid #D8D3C6;padding:8px;text-align:right} th{background:#F1EDE3}
  .num{font-family:Inter,monospace;direction:ltr;unicode-bidi:isolate;text-align:right}
  .ok{color:#16694E} .alert{color:#B3261E} .gold{color:#B8862E}
  @media print{button{display:none}}
</style></head><body>
${bodyHtml}
<p style="margin-top:28px"><button onclick="window.print()">طباعة / حفظ PDF</button></p>
</body></html>`)
  win.document.close()
}

export function exportMorningBrief(input: {
  nearestTitle: string
  fits: number
  tendersTotal: number
  blocked: number
  icvAlerts: number
  icvPercent: number
  decisionsHtml: string
  trackedHtml: string
}) {
  printHtml(
    'موجز الصباح — مجـان AI',
    `<h1>موجز الصباح — ${company.product}</h1>
    <p class="meta">${company.name} · ${new Date().toLocaleDateString('ar-OM')}</p>
    <h2>أقرب فرصة</h2>
    <p>${input.nearestTitle}</p>
    <h2>مؤشرات</h2>
    <ul>
      <li>مناقصات مناسبة: ${input.fits} من ${input.tendersTotal}</li>
      <li>فواتير موقوفة: ${input.blocked}</li>
      <li>تنبيهات ICV: ${input.icvAlerts}</li>
      <li>نسبة القيمة المحلية المضافة: ${input.icvPercent}%</li>
    </ul>
    <h2>قرارات اليوم</h2>
    <ul>${input.decisionsHtml}</ul>
    <h2>مناقصات متابَعة</h2>
    <ul>${input.trackedHtml}</ul>`,
  )
}

export function exportBidReport(tender: Tender, fitScoreValue: number) {
  const mats = (tender.requiredMaterials ?? ([] as RequiredMaterial[]))
    .map(
      (m) =>
        `<tr><td>${m.name}</td><td class="num">${m.qty ?? '—'}</td><td>${m.unit ?? ''}</td></tr>`,
    )
    .join('')

  printHtml(
    `تقرير عطاء — ${tender.id}`,
    `<h1>تقرير عطاء</h1>
    <p class="meta">${tender.title}</p>
    <p>${tender.authority} · ${tender.city} · ${omr(tender.valueOmr)}</p>
    <p>الموعد: ${formatDate(tender.deadline)} · ملاءمة ${fitScoreValue}/100 · ICV ${tender.icvRequired ?? '—'}%</p>
    <h2>الملخص</h2>
    <ul>${tender.summary.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h2>الشروط الحاكمة</h2>
    <ul>${tender.conditions.map((s) => `<li>${s}</li>`).join('')}</ul>
    <h2>المواد</h2>
    <table><thead><tr><th>المادة</th><th>الكمية</th><th>الوحدة</th></tr></thead>
    <tbody>${mats || '<tr><td colspan="3">—</td></tr>'}</tbody></table>`,
  )
}

export function exportWeeklyReport(input: {
  tenders: Tender[]
  invoices: InvoiceMatch[]
  suppliers: Supplier[]
  icvPercent: number
  icvTotal: number
  auditCount: number
}) {
  const { tenders, invoices, suppliers, icvPercent, icvTotal, auditCount } = input
  const fits = tenders.filter(isFit)
  const blocked = invoices.filter((i) => i.kind === 'price' || i.kind === 'qty')
  const icvAlerts = invoices.filter((i) => i.kind === 'icv')
  const expired = suppliers.filter((s) => isIcvExpired(s))
  const pulse = weeklyPulse.reduce((s, d) => s + d.count, 0)

  const tenderRows = fits
    .slice(0, 8)
    .map(
      (t) =>
        `<tr><td>${t.title}</td><td>${t.city}</td><td class="num">${omr(t.valueOmr)}</td><td>${formatDate(t.deadline)}</td><td>${daysLeft(t.deadline)}ي</td></tr>`,
    )
    .join('')

  const invRows = invoices
    .map((inv) => {
      const status =
        inv.kind === 'ok' ? 'معتمدة' : inv.kind === 'icv' ? 'تنبيه ICV' : 'موقوفة'
      const cls = inv.kind === 'ok' ? 'ok' : inv.kind === 'icv' ? 'gold' : 'alert'
      return `<tr><td class="num">${inv.invoiceNo}</td><td>${inv.vendor}</td><td>${inv.item}</td><td class="${cls}">${status}</td></tr>`
    })
    .join('')

  printHtml(
    'التقرير الأسبوعي الشامل — مجـان AI',
    `<h1>التقرير الأسبوعي الشامل</h1>
    <p class="meta">${company.product} · ${company.name} · ${new Date().toLocaleDateString('ar-OM')}</p>
    <p class="meta">جاهز لعرض الإدارة العليا أو البنك · سرّي</p>
    <h2>1. ملخص تنفيذي</h2>
    <ul>
      <li>مناقصات مكتشفة هذا الأسبوع (نبض): ${pulse}</li>
      <li>فرص مناسبة للدرجة: ${fits.length} من ${tenders.length}</li>
      <li>فواتير موقوفة: ${blocked.length}</li>
      <li>تنبيهات ICV / شهادات منتهية: ${icvAlerts.length + expired.length}</li>
      <li>نسبة القيمة المحلية المضافة: ${icvPercent}% (هدف ${company.icvTarget}%) · مشتريات ${omr(icvTotal)}</li>
      <li>قرارات مسجّلة في سجل النشاط: ${auditCount}</li>
    </ul>
    <h2>2. الفرص الحية (مناسبة)</h2>
    <table>
      <thead><tr><th>المناقصة</th><th>المدينة</th><th>القيمة</th><th>الموعد</th><th>متبقٍ</th></tr></thead>
      <tbody>${tenderRows || '<tr><td colspan="5">—</td></tr>'}</tbody>
    </table>
    <h2>3. الحارس المالي</h2>
    <table>
      <thead><tr><th>الرقم</th><th>المورد</th><th>الصنف</th><th>الحالة</th></tr></thead>
      <tbody>${invRows || '<tr><td colspan="4">—</td></tr>'}</tbody>
    </table>
    <h2>4. القيمة المحلية المضافة (ICV)</h2>
    <p>النسبة الحالية <strong class="num">${icvPercent}%</strong> مقابل هدف <strong class="num">${company.icvTarget}%</strong>.</p>
    <ul>
      ${expired.map((s) => `<li class="gold">شهادة منتهية: ${s.name} (${s.certificateId})</li>`).join('') || '<li class="ok">لا شهادات منتهية ضمن النطاق</li>'}
    </ul>
    <h2>5. خاتمة</h2>
    <p>أُعدّ هذا التقرير آلياً من مجـان AI (MVP محلي). البيانات داخل المتصفح — لا مزامنة سحابية.</p>`,
  )
}

export function exportAccountantReport(
  invoices: InvoiceMatch[],
  tolerance: number,
) {
  const rows = invoices
    .map((inv) => {
      const status =
        inv.kind === 'price' || inv.kind === 'qty'
          ? 'موقوفة'
          : inv.kind === 'icv'
            ? 'تنبيه ICV'
            : 'معتمدة'
      return `<tr><td class="num">${inv.invoiceNo}</td><td>${inv.vendor}</td><td>${inv.item}</td><td class="num">${inv.invoiceQty}</td><td class="num">${inv.invoicePrice}</td><td>${status}</td></tr>`
    })
    .join('')

  printHtml(
    'تقرير شهري — الحارس المالي',
    `<h1>تقرير المحاسب الشهري</h1>
    <p class="meta">حد التحمّل: ${tolerance}% · ${new Date().toLocaleDateString('ar-OM')}</p>
    <table><thead><tr><th>الرقم</th><th>المورد</th><th>الصنف</th><th>الكمية</th><th>السعر</th><th>الحالة</th></tr></thead>
    <tbody>${rows}</tbody></table>`,
  )
}
