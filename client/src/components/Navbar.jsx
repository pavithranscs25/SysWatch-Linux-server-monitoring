import { Activity, Server } from 'lucide-react'

function Navbar() {
  return (
    <header className="border-b border-white/[0.07] bg-[#0a1220]/95 px-5 py-4 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.08] text-cyan-300">
            <Server size={20} strokeWidth={1.8} />
          </div>
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-slate-100">
              SysWatch
            </h1>
            <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500">
              Linux Server Monitoring &amp; Auto-Healing Platform
            </p>
          </div>
        </div>

        <div className="hidden items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400 sm:flex">
          <Activity size={14} className="text-cyan-400" />
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          System live
        </div>
      </div>
    </header>
  )
}

export default Navbar
