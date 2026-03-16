import { motion } from 'framer-motion'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import type { expenseBreakdownData } from '../data/mockData'

const BAR_COLORS = ['#34d399', '#38bdf8', '#f59e0b', '#f97316', '#fb7185', '#22d3ee']

interface ExpenseBreakdownChartProps {
  data: typeof expenseBreakdownData
}

export default function ExpenseBreakdownChart({ data }: ExpenseBreakdownChartProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <XAxis dataKey="name" stroke="#94a3b8" />
          <YAxis stroke="#94a3b8" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#020617',
              borderColor: '#334155',
              borderRadius: 12,
              color: '#e2e8f0',
            }}
          />
          <Bar dataKey="value" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={BAR_COLORS[index % BAR_COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
