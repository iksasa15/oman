export function IcvGauge({
  percent,
  target,
  size = 220,
}: {
  percent: number
  target: number
  size?: number
}) {
  const stroke = 14
  const radius = (size - stroke * 2) / 2
  const circumference = 2 * Math.PI * radius
  const clamped = Math.min(100, Math.max(0, percent))
  const dash = (clamped / 100) * circumference
  const reached = percent >= target
  const color = reached ? '#0f7a45' : '#9a6b12'
  const center = size / 2

  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke="#e2dacb"
          strokeWidth={stroke}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
        />
      </svg>
      <div className="absolute text-center">
        <p className="text-4xl font-bold tracking-tight" style={{ color }}>
          {percent}%
        </p>
        <p className="mt-1 text-xs font-semibold text-muted">ICV Skills</p>
        <p className="text-xs text-gold">الهدف {target}%</p>
      </div>
    </div>
  )
}
