import { confidenceColor, siraj } from '../theme/tokens'

/**
 * مؤشر الثقة (Confidence Ring) — سِراج 1.4
 * حلقة تتدرج أحمر → ذهبي → أخضر حسب قرب النسبة من الهدف.
 */
export function IcvGauge({
  percent,
  target,
  size = 220,
}: {
  percent: number
  target: number
  size?: number
}) {
  const stroke = 12
  const radius = (size - stroke * 2) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(100, Math.max(0, percent))
  const progress = Math.min(1, target > 0 ? percent / Math.max(target, 1) : clamped / 100)
  const dash = progress * circumference
  const targetDash = Math.min(1, target / 100) * circumference
  const color = confidenceColor(percent, target)
  const center = size / 2
  const gradId = `siraj-confidence-${size}`

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={siraj.semantic.alert} />
            <stop offset="45%" stopColor={siraj.semantic.warn} />
            <stop offset="100%" stopColor={siraj.semantic.ok} />
          </linearGradient>
        </defs>

        {/* مسار خلفي */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={siraj.neutral.ink300}
          strokeWidth={stroke}
        />

        {/* طيف الثقة الكامل (خافت) — يوضح التدرّج */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeOpacity={0.18}
          strokeDasharray={`${targetDash} ${circumference}`}
        />

        {/* التقدّم الفعلي بألوان التدرّج */}
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth={stroke}
          strokeLinecap="butt"
          strokeDasharray={`${dash} ${circumference}`}
        />
      </svg>

      <div className="absolute text-center">
        <p className="font-latin text-4xl font-bold tracking-tight tabular-nums" style={{ color }}>
          {percent.toLocaleString('en-US', { maximumFractionDigits: 1 })}%
        </p>
        <p className="mt-1 text-xs font-semibold text-muted">القيمة المحلية المضافة</p>
        <p className="font-latin text-xs text-gold tabular-nums">
          الهدف {target.toLocaleString('en-US')}%
        </p>
      </div>
    </div>
  )
}

export const ConfidenceRing = IcvGauge
