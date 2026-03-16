import { motion } from 'framer-motion'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { salesReportData } from '../data/mockData'

interface SalesReportChartProps {
  data: typeof salesReportData
}

export default function SalesReportChart({ data }: SalesReportChartProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
      <ResponsiveContainer width="100%" height={320}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="dineIn" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#34d399" stopOpacity={0.55} />
              <stop offset="95%" stopColor="#34d399" stopOpacity={0.01} />
            </linearGradient>
          </defs>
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
          <Area type="monotone" dataKey="dineIn" stroke="#34d399" fillOpacity={1} fill="url(#dineIn)" />
          <Area type="monotone" dataKey="takeaway" stroke="#38bdf8" fillOpacity={0} />
          <Area type="monotone" dataKey="delivery" stroke="#f59e0b" fillOpacity={0} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
