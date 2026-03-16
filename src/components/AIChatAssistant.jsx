import { AnimatePresence, motion } from 'framer-motion'
import { BotMessageSquare, Send, Sparkles, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { financialSnapshot } from '../data/mockAnalytics.js'

const starterMessages = [
  { role: 'assistant', text: 'Hi, I am your AI finance assistant. Ask about sales, revenue, top items, or inventory.' },
]

function getAIResponse(query) {
  const normalized = query.toLowerCase().trim()

  if (normalized.includes('today sales') || normalized.includes('today revenue')) {
    return `Today's revenue is Rs ${financialSnapshot.todaySales.toLocaleString()}.`
  }
  if (normalized.includes('weekly revenue')) {
    return `Weekly revenue is Rs ${financialSnapshot.weeklyRevenue.toLocaleString()}.`
  }
  if (normalized.includes('top selling item')) {
    return `Top selling item today: ${financialSnapshot.topSellingItem}.`
  }
  if (normalized.includes('inventory status') || normalized.includes('low stock')) {
    return `Current low stock item: ${financialSnapshot.lowStockItem}.`
  }

  return 'I can help with: today sales, weekly revenue, top selling item, and inventory status.'
}

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState(starterMessages)
  const [isTyping, setIsTyping] = useState(false)

  const assistantLabel = useMemo(() => (isTyping ? 'AI is typing...' : 'AI Assistant'), [isTyping])

  function submitMessage(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setIsTyping(true)

    window.setTimeout(() => {
      const response = getAIResponse(text)
      setMessages((prev) => [...prev, { role: 'assistant', text: response }])
      setIsTyping(false)
    }, 700)
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="mb-3 w-[330px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/95 shadow-2xl backdrop-blur"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                <p className="text-sm font-semibold text-slate-100">{assistantLabel}</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-slate-400 hover:text-slate-100" aria-label="Close chat">
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-72 space-y-2 overflow-y-auto px-3 py-3">
              {messages.map((message, index) => (
                <div key={`${message.role}-${index}`} className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                      message.role === 'user' ? 'bg-cyan-500 text-slate-950' : 'bg-slate-800 text-slate-100'
                    }`}
                  >
                    {message.text}
                  </div>
                </div>
              ))}

              {isTyping ? (
                <div className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-2">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.25s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.15s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300" />
                </div>
              ) : null}
            </div>

            <form onSubmit={submitMessage} className="flex gap-2 border-t border-slate-800 p-3">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask: today sales"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
              />
              <button type="submit" className="rounded-lg bg-cyan-500 px-3 text-slate-950 transition hover:bg-cyan-400" aria-label="Send message">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        onClick={() => setIsOpen((value) => !value)}
        className="group inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/20 px-4 py-3 text-sm font-semibold text-cyan-100 shadow-lg transition hover:bg-cyan-500/30"
      >
        <BotMessageSquare className="h-4 w-4" />
        AI Assistant
      </button>
    </div>
  )
}
