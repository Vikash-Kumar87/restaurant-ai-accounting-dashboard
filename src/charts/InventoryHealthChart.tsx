import { Pie, PieChart, ResponsiveContainer, Tooltip, Cell } from 'recharts'
import { inventoryHealthData } from '../data/mockData'

const COLORS = ['#34d399', '#f59e0b', '#fb7185']

export default function InventoryHealthChart() {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <PieChart>
        <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: 12, color: '#e2e8f0' }} />
        <Pie data={inventoryHealthData} dataKey="value" nameKey="name" innerRadius={58} outerRadius={92}>
          {inventoryHealthData.map((entry, idx) => (
            <Cell key={entry.name} fill={COLORS[idx % COLORS.length]} />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  )
}
