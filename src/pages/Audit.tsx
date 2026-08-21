import { ScrollText } from 'lucide-react'
import { CURRENT_USER, ROLES } from '../lib/roles'
import { useSkillsData } from '../lib/useSkillsData'
import { Card } from '../components/Layout'

const actionLabel: Record<string, string> = {
  approve_invoice: 'اعتماد صرف',
  block_invoice: 'إيقاف صرف',
  icv_alert: 'تنبيه ICV',
  decision_check: 'قرار يومي',
  track_tender: 'متابعة مناقصة',
  send_alert: 'تنبيه',
  export_report: 'تصدير تقرير',
}

export function Audit() {
  const { auditLog } = useSkillsData()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">ثقة النظام المالي</p>
        <h2 className="siraj-h1 mt-1">سجل النشاط (Audit Trail)</h2>
        <p className="mt-2 max-w-2xl text-muted">
          كل اعتماد أو إيقاف يُسجَّل بالوقت واسم من اتخذه. حالياً:{' '}
          <strong>{CURRENT_USER.name}</strong> · دور{' '}
          <strong>{ROLES[CURRENT_USER.roleId].labelAr}</strong>
          {!CURRENT_USER.multiUserEnabled ? ' · تعدد المستخدمين غير مفعّل (بنية جاهزة)' : null}
        </p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="flex items-center gap-2 border-b border-line bg-sand-100/50 px-4 py-3 text-sm font-semibold">
          <ScrollText size={16} className="text-forest" />
          {auditLog.length} حدث
        </div>
        <ul className="divide-y divide-line">
          {auditLog.map((e) => (
            <li key={e.id} className="flex flex-wrap items-start justify-between gap-3 px-4 py-3 text-sm">
              <div>
                <p className="font-semibold">{e.summary}</p>
                <p className="mt-1 text-xs text-muted">
                  {actionLabel[e.action] ?? e.action} · {e.actorName} ({e.roleLabel})
                  {e.ref ? ` · مرجع ${e.ref}` : ''}
                </p>
              </div>
              <time className="font-latin shrink-0 text-xs text-muted">
                {new Date(e.at).toLocaleString('ar-OM')}
              </time>
            </li>
          ))}
        </ul>
      </Card>

      <Card className="p-5">
        <h3 className="font-bold">أدوار مُجهَّزة لاحقاً</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-3">
          {Object.values(ROLES).map((role) => (
            <div key={role.id} className="border border-line p-3 text-sm">
              <p className="font-semibold">{role.labelAr}</p>
              <p className="mt-1 font-latin text-[10px] text-muted">{role.id}</p>
              <ul className="mt-2 space-y-0.5 text-xs text-muted">
                {role.permissions.approveInvoices ? <li>• اعتماد فواتير</li> : null}
                {role.permissions.blockInvoices ? <li>• إيقاف صرف</li> : null}
                {role.permissions.sendAlerts ? <li>• تنبيهات</li> : null}
                {role.permissions.editIcv ? <li>• ICV</li> : null}
                {role.permissions.manageTenders ? <li>• مناقصات</li> : null}
                {role.permissions.viewAudit ? <li>• سجل النشاط</li> : null}
              </ul>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
