import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { expenseBreakdownData } from '../data/mockData'

const COLORS = ['#34d399', '#38bdf8', '#f59e0b', '#f97316', '#fb7185', '#22d3ee']

export default function ExpenseCategoryPieChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <PieChart>
        <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: 12, color: '#e2e8f0' }} />
        <Pie data={expenseBreakdownData} dataKey="value" nameKey="name" outerRadius={100} innerRadius={56}>
          {expenseBreakdownData.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}
