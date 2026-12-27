import {
  BellRing,
  LayoutDashboard,
  Server,
  Settings,
  TerminalSquare,
} from 'lucide-react'

const navigation = [
  { label: 'Dashboard', icon: LayoutDashboard, active: true },
  { label: 'Servers', icon: Server },
  { label: 'Logs', icon: TerminalSquare },
  { label: 'Alerts', icon: BellRing },
  { label: 'Settings', icon: Settings },
]

function Sidebar() {
  return (
    <aside className="w-full border-b border-white/[0.07] bg-[#0d121b] px-4 py-4 lg:fixed lg:inset-y-0 lg:left-0 lg:w-64 lg:border-r lg:border-b-0 lg:px-5 lg:py-6">
      <div className="flex items-center justify-between lg:block">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-400/10 text-emerald-400">
            <Server size={20} strokeWidth={2} />
          </div>
          <div>
            <p className="text-[15px] font-semibold tracking-tight text-white">
              OpsPulse
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-slate-500">
              Server Monitor
            </p>
          </div>
        </div>
        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-2.5 py-1 text-[10px] font-medium text-emerald-400 lg:hidden">
          Online
        </span>
      </div>

      <nav className="mt-4 flex gap-1 overflow-x-auto lg:mt-10 lg:block lg:space-y-1 lg:overflow-visible">
        {navigation.map(({ label, icon: Icon, active }) => (
          <button
            key={label}
            type="button"
            className={`flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium lg:w-full ${
              active
                ? 'bg-emerald-400/[0.09] text-emerald-400'
                : 'text-slate-500 hover:bg-white/[0.03] hover:text-slate-300'
            }`}
          >
            <Icon size={18} strokeWidth={1.8} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="hidden lg:absolute lg:bottom-6 lg:left-5 lg:right-5">
        <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-slate-400">System status</span>
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
          </div>
          <p className="mt-2 text-sm font-medium text-slate-200">All systems operational</p>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
