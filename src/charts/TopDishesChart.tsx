import { motion } from 'framer-motion'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { topSellingDishesData } from '../data/mockData'

const COLORS = ['#34d399', '#38bdf8', '#f59e0b', '#f97316', '#fb7185']

interface TopDishesChartProps {
  data: typeof topSellingDishesData
}

export default function TopDishesChart({ data }: TopDishesChartProps) {
  return (
    <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Tooltip
            contentStyle={{
              backgroundColor: '#020617',
              borderColor: '#334155',
              borderRadius: 12,
              color: '#e2e8f0',
            }}
          />
          <Pie data={data} dataKey="value" nameKey="dish" outerRadius={100} innerRadius={58} paddingAngle={3}>
            {data.map((entry, index) => (
              <Cell key={entry.dish} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  )
}
