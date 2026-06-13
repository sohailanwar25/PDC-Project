'use client'
import { useState, useEffect, useRef } from 'react'
import { PlusCircle, Trash2, Sparkles, GraduationCap } from 'lucide-react'

const THREAD_KEY = 'nexus_premium_threads'
const initialThread = () => ({ id: `thread_${Date.now()}`, title: 'Welcome Session', messages: [] })

function badge(role) {
  return role === 'user'
    ? { label: 'STUDENT_TELEMETRY_STREAM', color: 'text-[#06B6D4]' }
    : { label: 'GROUNDED_AI_ENGINE_MATRIX', color: 'text-[#6366F1]' }
}

export default function AdvisorPage() {
  const [threads, setThreads] = useState([])
  const [activeId, setActiveId] = useState(null)
  const [input, setInput] = useState('')
  const [latency, setLatency] = useState('0ms')
  const [slots, setSlots] = useState(0)
  const inputRef = useRef(null)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(THREAD_KEY) || 'null')
      if (Array.isArray(saved) && saved.length) {
        setThreads(saved)
        setActiveId(saved[0].id)
        return
      }
    } catch {
      // fallback
    }
    const starter = [initialThread()]
    setThreads(starter)
    setActiveId(starter[0].id)
    localStorage.setItem(THREAD_KEY, JSON.stringify(starter))
  }, [])

  useEffect(() => {
    const context = JSON.parse(localStorage.getItem('nexus_enterprise_context') || '{}')
    const total = Object.values(context).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0)
    setSlots(total)
  }, [])

  useEffect(() => {
    if (!threads.length) return
    localStorage.setItem(THREAD_KEY, JSON.stringify(threads))
  }, [threads])

  const activeThread = threads.find((thread) => thread.id === activeId) || threads[0] || initialThread()

  const addThread = () => {
    const next = { id: `thread_${Date.now()}`, title: 'New Session Node', messages: [] }
    setThreads((prev) => [next, ...prev])
    setActiveId(next.id)
  }

  const removeThread = (id) => {
    const updated = threads.filter((thread) => thread.id !== id)
    if (updated.length) {
      setThreads(updated)
      if (id === activeId) setActiveId(updated[0].id)
      return
    }
    const starter = [initialThread()]
    setThreads(starter)
    setActiveId(starter[0].id)
  }

  const renameThread = (id) => {
    const title = prompt('Rename session', threads.find((thread) => thread.id === id)?.title || '')
    if (!title) return
    setThreads((prev) => prev.map((thread) => (thread.id === id ? { ...thread, title } : thread)))
  }

  const sendMessage = async () => {
    if (!input.trim() || !activeId) return
    const userMessage = { role: 'user', content: input.trim(), ts: Date.now() }
    setThreads((prev) => prev.map((thread) => thread.id === activeId ? { ...thread, messages: [...thread.messages, userMessage], title: input.trim().slice(0, 36) } : thread))
    setInput('')
    inputRef.current?.blur()

    const start = performance.now()
    try {
      const response = await fetch('/api/rag', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: userMessage.content }) })
      const data = await response.json()
      const assistantMessage = { role: 'assistant', content: data.payloadResponse || `Error: ${data.error || 'No response'}`, ts: Date.now() }
      setLatency(`${Math.round(performance.now() - start)}ms`)
      setThreads((prev) => prev.map((thread) => thread.id === activeId ? { ...thread, messages: [...thread.messages, assistantMessage] } : thread))
    } catch (error) {
      setLatency(`${Math.round(performance.now() - start)}ms`)
      setThreads((prev) => prev.map((thread) => thread.id === activeId ? { ...thread, messages: [...thread.messages, { role: 'assistant', content: `Gateway error: ${error.message}`, ts: Date.now() }] } : thread))
    }
  }

  return (
    <div className="min-h-screen bg-[#090D1A] text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Executive Multi-Thread Intelligence Terminal</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Premium Advisory Workspace</h1>
          </div>
          <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Latency</p>
              <p className="mt-2 text-xl font-semibold text-[#06B6D4]">{latency}</p>
            </div>
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Slots</p>
              <p className="mt-2 text-xl font-semibold text-[#6366F1]">{slots}</p>
            </div>
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Routing</p>
              <p className="mt-2 text-sm font-semibold text-slate-100">llama-3.3-70b-versatile</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-[320px_1fr] gap-6">
          <aside className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-5 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Threads</p>
                <p className="text-sm text-white">Persistent session history</p>
              </div>
              <button onClick={addThread} className="rounded-full border border-[#06B6D4]/30 bg-[#08111d] px-3 py-2 text-sm text-[#06B6D4] flex items-center gap-2"><PlusCircle className="w-4 h-4" /> New</button>
            </div>
            <div className="max-h-[62vh] overflow-auto space-y-3">
              {threads.map((thread) => (
                <div key={thread.id} className={`rounded-3xl border px-4 py-3 ${thread.id === activeId ? 'border-[#6366F1] bg-[#0f172a]' : 'border-slate-800/40 bg-[#08101b] hover:border-[#06B6D4]/30 hover:bg-[#0b1220]'}`}>
                  <div className="flex items-start justify-between gap-3">
                    <button onClick={() => setActiveId(thread.id)} className="text-left flex-1">
                      <p className="text-sm font-semibold text-white truncate">{thread.title}</p>
                      <p className="text-xs text-slate-500 mt-1">{thread.messages.length} entries</p>
                    </button>
                    <div className="flex items-center gap-2">
                      <button onClick={() => renameThread(thread.id)} className="text-slate-400 text-[11px]">Rename</button>
                      <button onClick={() => removeThread(thread.id)} className="text-rose-400"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>

          <section className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-5 flex flex-col">
            <div className="flex-1 overflow-auto space-y-4 pb-4">
              {activeThread.messages.length ? activeThread.messages.map((message, index) => {
                const style = message.role === 'user'
                  ? 'bg-[#08111f] border border-slate-800 text-slate-100'
                  : 'bg-[#091629] border border-[#06B6D4]/20 text-slate-100 shadow-[0_12px_30px_rgba(6,182,212,0.12)]'
                const badgeData = badge(message.role)
                return (
                  <div key={index} className={`rounded-[28px] p-4 ${style}`}>
                    <div className="flex items-center gap-3 mb-2 text-[11px] uppercase tracking-[0.3em] font-semibold">
                      <span className={badgeData.color}>{badgeData.label}</span>
                    </div>
                    <p className="text-sm leading-7 whitespace-pre-wrap">{message.content}</p>
                  </div>
                )
              }) : (
                <div className="min-h-[260px] rounded-3xl border border-dashed border-slate-700/60 bg-[#08111f] flex flex-col items-center justify-center text-center text-slate-500 px-6 py-10">
                  <p className="text-sm font-semibold text-slate-200">No messages yet.</p>
                  <p className="mt-2 text-xs text-slate-500">Start a new session node and dispatch an advisory request.</p>
                </div>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-slate-800/50 flex gap-3">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && sendMessage()}
                className="flex-1 rounded-2xl border border-slate-800/60 bg-[#08101f] px-4 py-3 text-sm text-slate-100 focus:outline-none"
                placeholder="Ask the grounded advisor..."
              />
              <button onClick={sendMessage} className="rounded-2xl bg-gradient-to-r from-[#6366F1] to-[#06B6D4] px-5 py-3 text-xs uppercase tracking-[0.2em] text-white">Dispatch</button>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
