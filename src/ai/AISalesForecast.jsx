import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { revenueForecast } from '../data/mockData'

export default function AISalesForecast() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 800)
    return () => window.clearTimeout(timer)
  }, [])

  const confidence = 94
  const busiestDay = useMemo(() => {
    return revenueForecast.reduce((best, item) => (item.revenue > best.revenue ? item : best), revenueForecast[0])
  }, [])

  return (
    <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-emerald-900/20 p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-100">AI Sales Forecast</h3>
        <span className="rounded-full border border-emerald-400/40 bg-emerald-500/10 px-2 py-1 text-xs font-semibold text-emerald-300">
          {confidence}% confidence
        </span>
      </div>

      <p className="mt-1 text-xs text-slate-400">Predicted revenue for upcoming 7 days</p>

      <div className="mt-4 h-[190px]">
        {loading ? (
          <div className="h-full animate-pulse rounded-xl border border-slate-800 bg-slate-900/70" />
        ) : (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="h-full" transition={{ duration: 0.3 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueForecast}>
                <XAxis dataKey="day" tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} axisLine={false} tickLine={false} width={48} />
                <Tooltip
                  formatter={(value) => [`Rs ${Number(value).toLocaleString()}`, 'Forecast']}
                  contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: 12, color: '#e2e8f0' }}
                />
                <Line type="monotone" dataKey="revenue" stroke="#34d399" strokeWidth={3} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>

      <div className="mt-4 rounded-xl border border-cyan-500/20 bg-cyan-500/10 p-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">Insight</p>
        <p className="mt-1 text-sm text-cyan-100">
          {busiestDay.day} expected to be busiest day based on historical patterns.
        </p>
      </div>
    </div>
  )
}
