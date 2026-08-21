import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bell } from 'lucide-react'
import { useSkillsData } from '../lib/useSkillsData'

export function NotificationCenter() {
  const { notifications, unreadCount, notifReadIds, markNotifRead, markAllNotifsRead } =
    useSkillsData()
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const toneDot = {
    tender: 'bg-forest',
    invoice: 'bg-alert',
    icv: 'bg-gold',
  }

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="relative border border-line bg-paper p-2 text-ink hover:bg-sand-100"
        aria-label="مركز الإشعارات"
      >
        <Bell size={16} />
        {unreadCount > 0 ? (
          <span className="absolute -top-1 -start-1 grid min-w-4 place-items-center bg-alert px-1 font-latin text-[10px] font-bold text-paper">
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        ) : null}
      </button>

      {open ? (
        <div className="absolute end-0 top-full z-50 mt-2 w-80 border border-line bg-paper shadow-xl sm:w-96">
          <div className="flex items-center justify-between border-b border-line px-3 py-2">
            <p className="text-sm font-bold">مركز الإشعارات</p>
            <button
              type="button"
              onClick={markAllNotifsRead}
              className="text-[11px] text-forest hover:underline"
            >
              تعليم الكل كمقروء
            </button>
          </div>
          <ul className="max-h-72 overflow-y-auto">
            {notifications.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-muted">لا تنبيهات</li>
            ) : (
              notifications.map((n) => {
                const unread = !notifReadIds.includes(n.id)
                return (
                  <li key={n.id} className={unread ? 'bg-sand-100/60' : ''}>
                    <Link
                      to={n.href}
                      onClick={() => {
                        markNotifRead(n.id)
                        setOpen(false)
                      }}
                      className="flex gap-2 px-3 py-3 text-sm hover:bg-sand-100"
                    >
                      <span className={`mt-1.5 size-2 shrink-0 rounded-full ${toneDot[n.kind]}`} />
                      <span>
                        <span className="block leading-5">{n.title}</span>
                        <span className="mt-0.5 block text-[11px] text-muted">{n.at}</span>
                      </span>
                    </Link>
                  </li>
                )
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  )
}
