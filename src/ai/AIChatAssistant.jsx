import { AnimatePresence, motion } from 'framer-motion'
import { BotMessageSquare, Send, Sparkles, X } from 'lucide-react'
import { useState } from 'react'
import { chatbotSnapshot } from '../data/mockData'

function getResponse(query) {
  const q = query.toLowerCase().trim()
  if (q.includes('today sales') || q.includes('today revenue')) {
    return `Today's revenue is Rs ${chatbotSnapshot.todaySales.toLocaleString()}.`
  }
  if (q.includes('weekly revenue')) {
    return `Weekly revenue is Rs ${chatbotSnapshot.weeklyRevenue.toLocaleString()}.`
  }
  if (q.includes('top selling item') || q.includes('top selling dish')) {
    return `Top selling dish: ${chatbotSnapshot.topSellingItem}.`
  }
  if (q.includes('inventory status') || q.includes('low stock')) {
    return `Current low stock item: ${chatbotSnapshot.lowStockItem}.`
  }
  return 'I can help with: today sales, weekly revenue, top selling item, inventory status.'
}

export default function AIChatAssistant() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hi, I am your AI assistant. Ask about today sales, weekly revenue, top selling dish, or inventory status.',
    },
  ])

  function sendMessage(event) {
    event.preventDefault()
    const text = input.trim()
    if (!text) return

    setMessages((prev) => [...prev, { role: 'user', text }])
    setInput('')
    setTyping(true)

    window.setTimeout(() => {
      setMessages((prev) => [...prev, { role: 'assistant', text: getResponse(text) }])
      setTyping(false)
    }, 650)
  }

  return (
    <div className="fixed bottom-5 right-5 z-40">
      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            className="mb-3 w-[330px] overflow-hidden rounded-2xl border border-slate-700 bg-slate-900/95 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                <p className="text-sm font-semibold text-slate-100">{typing ? 'AI is typing...' : 'AI Assistant'}</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-slate-100">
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

              {typing ? (
                <div className="inline-flex items-center gap-1 rounded-xl bg-slate-800 px-3 py-2">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.25s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300 [animation-delay:-0.12s]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-slate-300" />
                </div>
              ) : null}
            </div>

            <form onSubmit={sendMessage} className="flex gap-2 border-t border-slate-800 p-3">
              <input
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask: today sales"
                className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 outline-none"
              />
              <button type="submit" className="rounded-lg bg-cyan-500 px-3 text-slate-950 hover:bg-cyan-400">
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <button
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/20 px-4 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-500/30"
      >
        <BotMessageSquare className="h-4 w-4" /> AI Assistant
      </button>
    </div>
  )
}
