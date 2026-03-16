import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from 'recharts'
import { profitMarginTrend } from '../data/mockData'

export default function ProfitMarginTrendChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={profitMarginTrend}>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="month" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: 12, color: '#e2e8f0' }} />
        <Line type="monotone" dataKey="margin" stroke="#34d399" strokeWidth={3} dot={{ r: 4 }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
