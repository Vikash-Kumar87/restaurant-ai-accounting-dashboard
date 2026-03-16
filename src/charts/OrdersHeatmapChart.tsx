import { motion } from 'framer-motion'
import { ordersHeatmapData } from '../data/mockData'

export default function OrdersHeatmapChart() {
  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
      <div className="space-y-2">
        <div className="grid grid-cols-3 gap-2 text-xs text-slate-400">
          <span>Day</span>
          <span>Lunch</span>
          <span>Dinner</span>
        </div>
        {ordersHeatmapData.map((row) => (
          <div key={row.day} className="grid grid-cols-3 gap-2 text-sm">
            <span className="text-slate-300">{row.day}</span>
            <span className={`rounded-md px-2 py-1 text-center ${row.lunch > 20 ? 'bg-emerald-500/30 text-emerald-200' : 'bg-emerald-500/10 text-emerald-300'}`}>
              {row.lunch}
            </span>
            <span className={`rounded-md px-2 py-1 text-center ${row.dinner > 30 ? 'bg-cyan-500/30 text-cyan-100' : 'bg-cyan-500/10 text-cyan-300'}`}>
              {row.dinner}
            </span>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
