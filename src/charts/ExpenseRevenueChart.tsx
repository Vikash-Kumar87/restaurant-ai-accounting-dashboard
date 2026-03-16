import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { expenseRevenueData } from '../data/mockData'

interface ExpenseRevenueChartProps {
  data: typeof expenseRevenueData
}

export default function ExpenseRevenueChart({ data }: ExpenseRevenueChartProps) {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.08 }}>
      {loading ? (
        <div className="h-[300px] animate-pulse rounded-xl border border-slate-800 bg-slate-900/70" />
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis dataKey="month" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#020617',
                borderColor: '#334155',
                borderRadius: 12,
                color: '#e2e8f0',
              }}
            />
            <Bar dataKey="revenue" fill="#34d399" radius={[8, 8, 0, 0]} />
            <Bar dataKey="expense" fill="#f97316" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )}
    </motion.div>
  )
}
