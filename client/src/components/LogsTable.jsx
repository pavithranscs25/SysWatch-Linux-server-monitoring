const levelStyles = {
  INFO: 'border-sky-400/20 bg-sky-400/[0.08] text-sky-300',
  WARN: 'border-amber-400/20 bg-amber-400/[0.08] text-amber-300',
  ERROR: 'border-orange-400/20 bg-orange-400/[0.08] text-orange-300',
  CRITICAL: 'border-rose-400/20 bg-rose-400/[0.08] text-rose-300',
}

function LogsTable({ logs }) {
  return (
    <section className="mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0d1828] shadow-[0_16px_45px_rgba(0,0,0,0.22)]">
      <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Recent Server Logs</h2>
          <p className="mt-1 text-xs text-slate-500">Latest system activity</p>
        </div>
        <span className="rounded-full border border-cyan-400/20 bg-cyan-400/[0.08] px-3 py-1 text-[10px] font-semibold text-cyan-300">
          LIVE
        </span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[850px] text-left">
          <thead>
            <tr className="border-b border-white/[0.07] text-[10px] uppercase tracking-[0.14em] text-slate-500">
              <th className="px-5 py-3 font-semibold">Timestamp</th>
              <th className="px-5 py-3 font-semibold">Level</th>
              <th className="px-5 py-3 font-semibold">Service</th>
              <th className="px-5 py-3 font-semibold">Message</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {logs.map((log) => (
              <tr key={`${log.timestamp}-${log.service}`} className="text-xs text-slate-400 hover:bg-white/[0.025]">
                <td className="whitespace-nowrap px-5 py-4 font-mono text-[11px] text-slate-500">
                  {log.timestamp}
                </td>
                <td className="whitespace-nowrap px-5 py-4">
                  <span className={`rounded-md border px-2 py-1 text-[10px] font-semibold ${levelStyles[log.level]}`}>
                    {log.level}
                  </span>
                </td>
                <td className="whitespace-nowrap px-5 py-4 font-medium text-slate-300">{log.service}</td>
                <td className="px-5 py-4">{log.message}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default LogsTable
