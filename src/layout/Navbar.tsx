import { Bell, Search, Settings2, UserCircle2 } from 'lucide-react'

interface NavbarProps {
  title: string
}

export default function Navbar({ title }: NavbarProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl">
      <div className="flex flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <h1 className="text-lg font-semibold text-slate-100 sm:text-xl">{title}</h1>
          <p className="text-xs text-slate-400 sm:text-sm">Restaurant Accounting Command Center</p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 sm:flex">
            <Search className="h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search transactions..."
              className="w-44 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-500"
            />
          </div>
          <button className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-400 transition hover:text-slate-100">
            <Bell className="h-4 w-4" />
          </button>
          <button className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-400 transition hover:text-slate-100">
            <Settings2 className="h-4 w-4" />
          </button>
          <button className="rounded-xl border border-slate-700 bg-slate-900 p-2 text-slate-200 transition hover:text-white">
            <UserCircle2 className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
