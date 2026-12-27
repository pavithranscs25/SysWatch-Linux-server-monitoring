function RecentAlerts({ incidents, loading, error }) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1828] shadow-[0_16px_45px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Recent Incidents</h2>
          <p className="mt-1 text-xs text-slate-500">Latest server activity</p>
        </div>
        <span className="rounded-full border border-rose-400/20 bg-rose-400/[0.08] px-3 py-1 text-[10px] font-semibold text-rose-300">
          {incidents.length} RECENT
        </span>
      </div>

      {loading ? (
        <div className="px-5 py-8 text-center text-xs text-slate-500">
          Loading recent incidents...
        </div>
      ) : error ? (
        <div role="alert" className="px-5 py-8 text-center text-xs text-rose-300">
          Unable to load incidents: {error}
        </div>
      ) : incidents.length === 0 ? (
        <div className="px-5 py-8 text-center text-xs text-slate-500">
          No recent incidents
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.14em] text-slate-500">
                <th className="px-5 py-3 font-semibold">ID</th>
                <th className="px-5 py-3 font-semibold">Type</th>
                <th className="px-5 py-3 font-semibold">Severity</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Source</th>
                <th className="px-5 py-3 font-semibold">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.05]">
              {incidents.map((incident) => (
                <tr key={incident.id} className="text-xs text-slate-400 hover:bg-white/[0.025]">
                  <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-300">
                    {incident.id}
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">{incident.type}</td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${
                      incident.severity === 'HIGH'
                        ? 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300'
                        : 'border-sky-400/20 bg-sky-400/[0.08] text-sky-300'
                    }`}>
                      {incident.severity}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">
                    <span className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${
                      incident.status === 'OPEN'
                        ? 'border-amber-400/20 bg-amber-400/[0.08] text-amber-300'
                        : 'border-emerald-400/20 bg-emerald-400/[0.08] text-emerald-300'
                    }`}>
                      {incident.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-4">{incident.source}</td>
                  <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-slate-500">
                    {incident.created}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default RecentAlerts
