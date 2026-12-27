const series = [
  { key: 'cpuUsage', label: 'CPU', color: '#22d3ee' },
  { key: 'ramUsage', label: 'RAM', color: '#a78bfa' },
  { key: 'diskUsage', label: 'Disk', color: '#34d399' },
]

function formatTime(timestamp) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return ''
  }

  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function MetricHistoryChart({ metrics, loading, error }) {
  if (loading) {
    return (
      <section className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0d1828] px-5 py-10 text-center text-xs text-slate-500">
        Loading metric history...
      </section>
    )
  }

  if (error) {
    return (
      <section role="alert" className="mt-6 rounded-2xl border border-rose-400/20 bg-[#0d1828] px-5 py-10 text-center text-xs text-rose-300">
        Unable to load metric history: {error}
      </section>
    )
  }

  if (metrics.length === 0) {
    return (
      <section className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0d1828] px-5 py-10 text-center text-xs text-slate-500">
        No metric history available
      </section>
    )
  }

  const history = [...metrics].reverse()
  const width = 1000
  const height = 260
  const left = 48
  const right = 20
  const top = 24
  const bottom = 48
  const plotWidth = width - left - right
  const plotHeight = height - top - bottom

  const getPoint = (metric, key, index) => {
    const value = Math.min(100, Math.max(0, Number(metric[key]) || 0))
    const x = history.length === 1
      ? left + plotWidth / 2
      : left + (index / (history.length - 1)) * plotWidth
    const y = top + ((100 - value) / 100) * plotHeight

    return { x, y, value }
  }

  const firstTimestamp = formatTime(history[0]?.timestamp)
  const lastTimestamp = formatTime(history[history.length - 1]?.timestamp)

  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1828] shadow-[0_16px_45px_rgba(0,0,0,0.22)]">
      <div className="flex flex-col gap-3 border-b border-white/[0.07] px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Metric History</h2>
          <p className="mt-1 text-xs text-slate-500">CPU, RAM and disk usage over time</p>
        </div>
        <div className="flex gap-4 text-[10px] text-slate-400">
          {series.map((item) => (
            <span key={item.key} className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.color }} />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto px-2 py-4 sm:px-5">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="min-w-[720px] w-full"
          role="img"
          aria-label="CPU, RAM and disk usage history chart"
        >
          {[0, 25, 50, 75, 100].map((value) => {
            const y = top + ((100 - value) / 100) * plotHeight

            return (
              <g key={value}>
                <line
                  x1={left}
                  y1={y}
                  x2={width - right}
                  y2={y}
                  stroke="rgba(255,255,255,0.07)"
                  strokeWidth="1"
                />
                <text x="8" y={y + 4} fill="#64748b" fontSize="11">
                  {value}%
                </text>
              </g>
            )
          })}

          {series.map((item) => {
            const points = history.map((metric, index) => getPoint(metric, item.key, index))
            const pointString = points.map((point) => `${point.x},${point.y}`).join(' ')

            return (
              <g key={item.key}>
                <polyline
                  points={pointString}
                  fill="none"
                  stroke={item.color}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {points.map((point, index) => (
                  <circle
                    key={`${item.key}-${index}`}
                    cx={point.x}
                    cy={point.y}
                    r="3"
                    fill={item.color}
                  >
                    <title>{`${item.label}: ${point.value.toFixed(1)}%`}</title>
                  </circle>
                ))}
              </g>
            )
          })}

          <text x={left} y={height - 12} fill="#64748b" fontSize="11">
            {firstTimestamp}
          </text>
          <text x={width - right} y={height - 12} fill="#64748b" fontSize="11" textAnchor="end">
            {lastTimestamp}
          </text>
        </svg>
      </div>
    </section>
  )
}

export default MetricHistoryChart
