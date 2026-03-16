import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { salesAnalytics } from '../data/mockData'

interface SalesAnalyticsChartProps {
  data: typeof salesAnalytics
}

export default function SalesAnalyticsChart({ data }: SalesAnalyticsChartProps) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      {loading ? (
        <div className="h-[300px] animate-pulse rounded-xl border border-slate-800 bg-slate-900/70" />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="day" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                borderColor: '#334155',
                borderRadius: 12,
                color: '#e2e8f0',
              }}
            />
            <Line type="monotone" dataKey="sales" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  )
}
