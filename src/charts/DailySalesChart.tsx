import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { dailySalesData } from '../data/mockData'

export default function DailySalesChart() {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={dailySalesData}>
        <defs>
          <linearGradient id="dailySalesFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.45} />
            <stop offset="95%" stopColor="#22d3ee" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
        <XAxis dataKey="day" stroke="#94a3b8" />
        <YAxis stroke="#94a3b8" />
        <Tooltip contentStyle={{ backgroundColor: '#020617', borderColor: '#334155', borderRadius: 12, color: '#e2e8f0' }} />
        <Area type="monotone" dataKey="amount" stroke="#22d3ee" fill="url(#dailySalesFill)" />
      </AreaChart>
    </ResponsiveContainer>
  )
}
