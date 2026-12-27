function StatCard({ label, value, percentage, loading }) {
  const progress = Math.min(100, Math.max(0, Number(percentage) || 0))

  return (
    <article className="relative min-h-32 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1828] px-5 py-5 shadow-[0_12px_35px_rgba(0,0,0,0.18)] sm:px-6">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />
      <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500 sm:text-xs">
        {label}
      </p>
      <p className="mt-4 text-3xl font-semibold tracking-tight text-slate-100">
        {loading ? 'Loading...' : value}
      </p>
      <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-white/[0.05]">
        <div
          className="h-full rounded-full bg-cyan-400/70"
          style={{ width: `${loading ? 0 : progress}%` }}
        />
      </div>
    </article>
  )
}

export default StatCard
