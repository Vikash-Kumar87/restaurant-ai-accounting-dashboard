import { motion } from 'framer-motion'
import { BrainCircuit } from 'lucide-react'
import { aiInsights } from '../data/mockAnalytics.js'

export default function AIInsightPanel() {
  return (
    <section className="space-y-3 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-violet-900/15 p-5">
      <div className="flex items-center gap-2">
        <BrainCircuit className="h-4 w-4 text-violet-300" />
        <h3 className="text-sm font-semibold text-slate-100">AI Business Insights</h3>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {aiInsights.map((insight, index) => (
          <motion.div
            key={insight}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: index * 0.08 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 text-sm text-slate-200"
          >
            {insight}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
