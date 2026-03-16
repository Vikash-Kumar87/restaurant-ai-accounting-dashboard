import { motion } from 'framer-motion'
import { BarChart3, Boxes, ClipboardList, LayoutDashboard, Menu, ReceiptText, X } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navLinks = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

interface SidebarProps {
  collapsed: boolean
  onToggle: () => void
}

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 96 : 260 }}
      transition={{ type: 'spring', stiffness: 220, damping: 24 }}
      className="hidden border-r border-slate-800 bg-slate-950/90 p-4 md:block"
    >
      <div className="flex h-full flex-col">
        <div className="mb-8 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-emerald-500/20 p-2 text-emerald-300">
              <ReceiptText className="h-5 w-5" />
            </div>
            {!collapsed ? <span className="text-sm font-semibold text-slate-100">Meru Ledger</span> : null}
          </div>
          <button
            type="button"
            onClick={onToggle}
            className="rounded-lg border border-slate-700 bg-slate-900 p-1.5 text-slate-300 transition hover:border-emerald-500/50 hover:text-emerald-200"
            aria-label="Toggle sidebar"
          >
            {collapsed ? <Menu className="h-4 w-4" /> : <X className="h-4 w-4" />}
          </button>
        </div>

        <nav className="space-y-2">
          {navLinks.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                [
                  'group flex items-center rounded-xl px-3 py-2 text-sm transition',
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500/20 to-cyan-500/10 text-emerald-200 ring-1 ring-emerald-500/30'
                    : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-100',
                ].join(' ')
              }
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!collapsed ? <span className="ml-3">{label}</span> : null}
            </NavLink>
          ))}
        </nav>

        {!collapsed ? (
          <div className="mt-auto rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">Today Snapshot</p>
            <p className="mt-2 text-sm font-semibold text-slate-100">Cash flow is up 8.4%</p>
            <p className="mt-1 text-xs text-slate-400">Compared to same day last week</p>
          </div>
        ) : null}
      </div>
    </motion.aside>
  )
}
