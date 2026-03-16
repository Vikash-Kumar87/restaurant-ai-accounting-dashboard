import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import CountUpValue from './CountUpValue'

interface MetricCardProps {
  title: string
  value: string
  hint?: string
  icon: ReactNode
  numericValue?: number
  prefix?: string
  suffix?: string
}

export default function MetricCard({ title, value, hint, icon, numericValue, prefix, suffix }: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 shadow-[0_10px_30px_rgba(0,0,0,0.3)]"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-slate-400">{title}</p>
          <p className="mt-3 text-2xl font-bold text-slate-100">
            {typeof numericValue === 'number' ? <CountUpValue value={numericValue} prefix={prefix} suffix={suffix} /> : value}
          </p>
          {hint ? <p className="mt-2 text-sm text-slate-400">{hint}</p> : null}
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-800/70 p-2.5 text-emerald-300">{icon}</div>
      </div>
    </motion.div>
  )
}
