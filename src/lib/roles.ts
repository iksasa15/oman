/**
 * أدوار المستخدمين — بنية جاهزة لتعدد المستخدمين لاحقاً.
 * في MVP الحالي يعمل مستخدم واحد فقط (المدير).
 */

export type RoleId = 'manager' | 'accountant' | 'buyer'

export type Role = {
  id: RoleId
  labelAr: string
  permissions: {
    approveInvoices: boolean
    blockInvoices: boolean
    sendAlerts: boolean
    editIcv: boolean
    manageTenders: boolean
    viewAudit: boolean
  }
}

export const ROLES: Record<RoleId, Role> = {
  manager: {
    id: 'manager',
    labelAr: 'مدير',
    permissions: {
      approveInvoices: true,
      blockInvoices: true,
      sendAlerts: true,
      editIcv: true,
      manageTenders: true,
      viewAudit: true,
    },
  },
  accountant: {
    id: 'accountant',
    labelAr: 'محاسب',
    permissions: {
      approveInvoices: true,
      blockInvoices: true,
      sendAlerts: false,
      editIcv: false,
      manageTenders: false,
      viewAudit: true,
    },
  },
  buyer: {
    id: 'buyer',
    labelAr: 'مهندس مشتريات',
    permissions: {
      approveInvoices: false,
      blockInvoices: false,
      sendAlerts: true,
      editIcv: true,
      manageTenders: true,
      viewAudit: false,
    },
  },
}

/** المستخدم الحالي في MVP — دائماً المدير */
export const CURRENT_USER = {
  id: 'user-manager',
  name: 'مدير الشركة',
  roleId: 'manager' as RoleId,
  multiUserEnabled: false as const,
}

export function currentRole() {
  return ROLES[CURRENT_USER.roleId]
}
