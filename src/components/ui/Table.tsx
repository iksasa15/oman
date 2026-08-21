import type { ReactNode, TableHTMLAttributes, TdHTMLAttributes, ThHTMLAttributes } from 'react'

export function Table({
  children,
  className = '',
  ...props
}: TableHTMLAttributes<HTMLTableElement> & { children: ReactNode }) {
  return (
    <div className="overflow-x-auto border border-line bg-paper">
      <table className={`w-full min-w-[480px] text-sm ${className}`} {...props}>
        {children}
      </table>
    </div>
  )
}

export function THead({ children }: { children: ReactNode }) {
  return <thead className="bg-sand-100 text-xs text-muted">{children}</thead>
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-line">{children}</tbody>
}

export function TR({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <tr className={`hover:bg-sand/50 ${className}`}>{children}</tr>
}

export function TH({
  children,
  className = '',
  money = false,
  ...props
}: ThHTMLAttributes<HTMLTableCellElement> & { money?: boolean }) {
  return (
    <th
      className={`px-3 py-3 text-right font-medium ${money ? 'siraj-money' : ''} ${className}`}
      {...props}
    >
      {children}
    </th>
  )
}

export function TD({
  children,
  className = '',
  money = false,
  ...props
}: TdHTMLAttributes<HTMLTableCellElement> & { money?: boolean }) {
  return (
    <td className={`px-3 py-3 ${money ? 'siraj-money' : ''} ${className}`} {...props}>
      {children}
    </td>
  )
}
