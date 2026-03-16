import { motion } from 'framer-motion'
import { useMemo, useState } from 'react'

const categoryRules = [
  { keywords: ['chicken', 'vegetable', 'ingredients', 'purchase', 'tomato', 'rice', 'food'], category: 'Inventory', confidence: 92 },
  { keywords: ['electricity', 'power', 'water', 'gas', 'utility'], category: 'Utilities', confidence: 89 },
  { keywords: ['salary', 'wage', 'payroll', 'staff payment'], category: 'Payroll', confidence: 95 },
  { keywords: ['marketing', 'ads', 'campaign', 'promotion'], category: 'Marketing', confidence: 90 },
]

function analyzeExpense(description) {
  const text = description.toLowerCase()

  for (const rule of categoryRules) {
    if (rule.keywords.some((keyword) => text.includes(keyword))) {
      return { category: rule.category, confidence: rule.confidence }
    }
  }

  return { category: 'General Operations', confidence: 74 }
}

export default function ExpenseAnalyzer() {
  const [input, setInput] = useState('')
  const [submittedValue, setSubmittedValue] = useState('')

  const result = useMemo(() => {
    if (!submittedValue.trim()) return null
    return analyzeExpense(submittedValue)
  }, [submittedValue])

  function onSubmit(event) {
    event.preventDefault()
    setSubmittedValue(input)
  }

  return (
    <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/95 via-slate-900/70 to-sky-900/20 p-5">
      <h3 className="text-sm font-semibold text-slate-100">AI Expense Categorization</h3>
      <p className="mt-1 text-xs text-slate-400">Classify expense entries using smart rule-based analysis</p>

      <form onSubmit={onSubmit} className="mt-4 space-y-3">
        <input
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Example: Chicken purchase Rs 3000"
          className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none placeholder:text-slate-500"
        />
        <button
          type="submit"
          className="rounded-lg bg-sky-500 px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-400"
        >
          Analyze Expense
        </button>
      </form>

      {result ? (
        <motion.div
          key={`${result.category}-${result.confidence}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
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
