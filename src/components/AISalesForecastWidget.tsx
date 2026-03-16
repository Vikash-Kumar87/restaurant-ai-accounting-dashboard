import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import CountUpValue from './CountUpValue'
import { revenueForecast } from '../data/mockAnalytics.js'

export default function AISalesForecastWidget() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900)
    return () => window.clearTimeout(timer)
  }, [])

  const highestDay = useMemo(() => {
    return revenueForecast.reduce((prev, current) => (current.revenue > prev.revenue ? current : prev), revenueForecast[0])
  }, [])

  const totalWeekPrediction = useMemo(() => {
    return revenueForecast.reduce((sum, item) => sum + item.revenue, 0)
  }, [])

  return (
    <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-emerald-900/20 p-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-sm font-semibold text-slate-100">AI Sales Forecast</h3>
          <p className="mt-1 text-xs text-slate-400">Predicted revenue for next 7 days</p>
        </div>
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-[11px] font-semibold text-emerald-300">
          Forecast Engine v2
        </div>
      </div>

      <p className="mt-4 text-xs uppercase tracking-widest text-slate-500">Expected Week Revenue</p>
      <p className="mt-2 text-2xl font-bold text-emerald-300">
        <CountUpValue value={totalWeekPrediction} prefix="Rs " />
      </p>

      <div className="mt-4 h-[190px]">
        {loading ? (
          <div className="h-full animate-pulse rounded-xl border border-slate-800 bg-slate-900/70" />
        ) : (
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="h-full">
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
        <p className="text-xs font-semibold uppercase tracking-widest text-cyan-200">AI Insight</p>
        <p className="mt-1 text-sm text-cyan-100">
          Based on previous patterns, {highestDay.day} is expected to be the busiest day.
        </p>
      </div>
    </div>
  )
}
