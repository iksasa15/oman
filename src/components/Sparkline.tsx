export function Sparkline({
  values,
  width = 160,
  height = 40,
  color = '#16694E',
  className = '',
}: {
  values: number[]
  width?: number
  height?: number
  color?: string
  className?: string
}) {
  if (!values.length) return null
  const max = Math.max(...values, 1)
  const step = width / Math.max(values.length - 1, 1)
  const points = values
    .map((v, i) => {
      const x = i * step
      const y = height - (v / max) * (height - 4) - 2
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="xMidYMid meet"
      className={`max-w-full overflow-visible ${className}`}
      aria-hidden
    >
      <polyline fill="none" stroke={color} strokeWidth="2" points={points} />
      {values.map((v, i) => (
        <circle
          key={i}
          cx={i * step}
          cy={height - (v / max) * (height - 4) - 2}
          r="2.5"
          fill={color}
        />
      ))}
    </svg>
  )
}
