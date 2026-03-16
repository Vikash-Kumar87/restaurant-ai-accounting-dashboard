import { AnimatePresence, motion } from 'framer-motion'
import { BarChart3, Boxes, ClipboardList, LayoutDashboard, Plus } from 'lucide-react'
import { useMemo, useState } from 'react'
import { NavLink, Route, Routes, useLocation } from 'react-router-dom'
import AIChatAssistant from './ai/AIChatAssistant.jsx'
import Navbar from './layout/Navbar'
import Sidebar from './layout/Sidebar'
import Dashboard from './pages/Dashboard'
import Inventory from './pages/Inventory'
import Orders from './pages/Orders'
import Reports from './pages/Reports'

const mobileNavItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/orders', label: 'Orders', icon: ClipboardList },
  { to: '/inventory', label: 'Inventory', icon: Boxes },
  { to: '/reports', label: 'Reports', icon: BarChart3 },
]

function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.24 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/inventory" element={<Inventory />} />
          <Route path="/reports" element={<Reports />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

function App() {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const location = useLocation()

  const pageTitle = useMemo(() => {
    switch (location.pathname) {
      case '/orders':
        return 'Orders'
      case '/inventory':
        return 'Inventory'
      case '/reports':
        return 'Reports'
      default:
        return 'Dashboard'
    }
  }, [location.pathname])

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-100">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_10%_20%,rgba(45,212,191,0.12),transparent_38%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.12),transparent_32%),linear-gradient(to_bottom,#020617,#020617)]" />
      <div className="relative flex min-h-screen">
        <Sidebar collapsed={isSidebarCollapsed} onToggle={() => setIsSidebarCollapsed((value) => !value)} />

        <div className="flex min-h-screen flex-1 flex-col">
          <Navbar title={pageTitle} />

          <main className="flex-1 px-4 py-5 pb-24 sm:px-6">
            <AnimatedRoutes />
          </main>
        </div>
      </div>

      <nav className="fixed bottom-3 left-1/2 z-30 flex w-[calc(100%-24px)] max-w-md -translate-x-1/2 items-center justify-between rounded-2xl border border-slate-700 bg-slate-900/90 p-2 backdrop-blur md:hidden">
        {mobileNavItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              [
                'flex min-w-[68px] flex-col items-center rounded-xl px-2 py-2 text-[11px] font-medium transition',
                isActive ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:text-slate-200',
              ].join(' ')
            }
          >
            <Icon className="mb-1 h-4 w-4" />
            {label}
          </NavLink>
        ))}
      </nav>

      <AIChatAssistant />

      <button className="fixed bottom-24 left-5 z-30 hidden items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/20 px-4 py-3 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-500/30 md:inline-flex">
        <Plus className="h-4 w-4" />
        Quick Add
      </button>
    </div>
  )
}

export default App
