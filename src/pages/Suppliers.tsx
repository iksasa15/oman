import { Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import { isIcvExpired } from '../data'
import { useSkillsData } from '../lib/useSkillsData'
import { omr } from '../lib/format'
import { Badge, Card } from '../components/Layout'

export function Suppliers() {
  const { suppliers, setSupplierRating } = useSkillsData()

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-forest">صفحة جديدة</p>
        <h2 className="siraj-h1 mt-1">لوحة الموردين</h2>
        <p className="mt-2 max-w-2xl text-muted">
          نفس بيانات{' '}
          <Link to="/icv" className="font-semibold text-forest underline">
            القيمة المحلية المضافة
          </Link>
          : تقييم النجوم وتاريخ التعامل يغذي المحاكي والشهادات.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {suppliers.map((s) => {
          const expired = isIcvExpired(s)
          const rating = s.rating ?? 3
          return (
            <Card key={s.id} className="p-5" cut>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {s.type} · {s.category} · {s.city}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {s.local ? <Badge tone="ok">محلي</Badge> : <Badge tone="alert">أجنبي</Badge>}
                  {s.sme ? <Badge tone="gold">SME</Badge> : null}
                  {expired ? <Badge tone="gold">ICV منتهية</Badge> : s.icvCertified ? <Badge tone="ok">ICV</Badge> : null}
                </div>
              </div>

              <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
                <div>
                  <dt className="text-xs text-muted">آخر مشروع</dt>
                  <dd className="mt-0.5 font-medium">{s.lastProject ?? '—'}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">صفقات</dt>
                  <dd className="mt-0.5 font-medium siraj-money">{s.deals ?? 0}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">الالتزام بالمواعيد</dt>
                  <dd className="mt-0.5 font-medium siraj-money">{s.onTimePercent ?? '—'}%</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">إنفاق تقريبي</dt>
                  <dd className="mt-0.5 font-medium siraj-money">{omr(s.spendOmr ?? 0)}</dd>
                </div>
              </dl>

              <div className="mt-4 border-t border-line pt-4">
                <p className="mb-2 text-xs text-muted">تقييم المدير بعد التعامل</p>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setSupplierRating(s.id, n)}
                      className={n <= rating ? 'text-gold' : 'text-line'}
                      aria-label={`${n} نجوم`}
                    >
                      <Star size={20} fill={n <= rating ? 'currentColor' : 'none'} />
                    </button>
                  ))}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
