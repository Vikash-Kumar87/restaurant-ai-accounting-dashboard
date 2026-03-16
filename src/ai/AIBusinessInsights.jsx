import { motion } from 'framer-motion'
import { BrainCircuit } from 'lucide-react'
import { aiInsights } from '../data/mockData'

export default function AIBusinessInsights() {
  return (
    <section className="space-y-3 rounded-2xl border border-violet-500/30 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-violet-900/20 p-5">
      <div className="flex items-center gap-2">
        <BrainCircuit className="h-4 w-4 text-violet-300" />
        <h3 className="text-sm font-semibold text-slate-100">AI Business Insights</h3>
      </div>

      <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
        {aiInsights.map((insight, index) => (
          <motion.article
            key={insight}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.25, delay: index * 0.08 }}
            whileHover={{ y: -3 }}
            className="rounded-xl border border-slate-700 bg-slate-900/80 p-3 text-sm text-slate-200"
          >
            {insight}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
