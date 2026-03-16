import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const rules = [
  { terms: ['ingredient', 'chicken', 'rice', 'tomato', 'purchase', 'food'], category: 'Inventory', confidence: 92 },
  { terms: ['electricity', 'power', 'water', 'gas'], category: 'Utilities', confidence: 89 },
  { terms: ['salary', 'wage', 'payroll', 'staff'], category: 'Payroll', confidence: 95 },
  { terms: ['advertising', 'marketing', 'ads', 'campaign'], category: 'Marketing', confidence: 91 },
]

function classify(text) {
  const normalized = text.toLowerCase()
  for (const rule of rules) {
    if (rule.terms.some((term) => normalized.includes(term))) {
      return { category: rule.category, confidence: rule.confidence }
    }
  }
  return { category: 'General Operations', confidence: 73 }
}

export default function ExpenseAnalyzer() {
  const [query, setQuery] = useState('')
  const [submitted, setSubmitted] = useState('')

  const result = useMemo(() => {
    if (!submitted.trim()) return null
    return classify(submitted)
  }, [submitted])

  return (
    <div className="rounded-2xl border border-sky-500/30 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-sky-900/20 p-5">
      <h3 className="text-sm font-semibold text-slate-100">AI Expense Categorization</h3>
      <p className="mt-1 text-xs text-slate-400">Try: Chicken purchase Rs 3000</p>

      <form
        className="mt-4 flex flex-col gap-3"
        onSubmit={(event) => {
          event.preventDefault()
          setSubmitted(query)
        }}
      >
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Expense description"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
        />
        <button type="submit" className="w-fit rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-400">
          Analyze
        </button>
      </form>

      {result ? (
        <motion.div
          key={`${result.category}-${result.confidence}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="mt-4 rounded-xl border border-slate-700 bg-slate-900/80 p-3"
        >
          <p className="text-sm text-slate-300">
            Expense Category: <span className="font-semibold text-emerald-300">{result.category}</span>
          </p>
          <p className="mt-1 text-sm text-slate-300">
            Confidence Score: <span className="font-semibold text-cyan-300">{result.confidence}%</span>
          </p>
        </motion.div>
      ) : null}
    </div>
  )
}
