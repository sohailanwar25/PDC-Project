'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { UploadCloud, Database, Thermometer, Activity } from 'lucide-react'

const categories = [
  { id: 'academic', label: 'Academic Syllabus Metrics' },
  { id: 'market', label: 'Corporate Market Vectors' },
  { id: 'competency', label: 'Professional Competency Blueprints' },
]
const initialContext = { academic: [], market: [], competency: [] }

export default function IngestPage() {
  const [activeTab, setActiveTab] = useState('academic')
  const [contextStore, setContextStore] = useState(initialContext)
  const [status, setStatus] = useState('Idle')
  const [telemetry, setTelemetry] = useState({ density: 0, temperature: 34, clusterHealth: 'NOMINAL' })
  const fileInputRef = useRef(null)

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('nexus_enterprise_context') || 'null')
      if (stored) setContextStore(stored)
    } catch {
      setContextStore(initialContext)
    }

    const interval = setInterval(() => {
      setTelemetry((prev) => ({
        density: Math.min(100, Math.max(0, prev.density + Math.round(Math.random() * 6 - 2))),
        temperature: Math.max(28, Math.min(48, Math.round(34 + Math.sin(Date.now() / 7800) * 6 + Math.random() * 2))),
        clusterHealth: Math.random() > 0.1 ? 'NOMINAL' : 'DEGRADED',
      }))
    }, 2000)

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    localStorage.setItem('nexus_enterprise_context', JSON.stringify(contextStore))
  }, [contextStore])

  const parseFile = async (file) => {
    const text = await file.text()
    return { name: file.name, size: file.size, text, type: file.type || 'text/plain', importedAt: new Date().toISOString() }
  }

  const syncToServer = async (items) => {
    try {
      const docs = items.map((item) => `${item.name}\n\n${item.text}`)
      await fetch('/api/rag', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ documents: docs }) })
      setStatus('Server sync complete')
    } catch {
      setStatus('Server sync failed')
    }
  }

  const addFiles = async (files, categoryId) => {
    const parsed = []
    for (const file of Array.from(files)) {
      parsed.push(await parseFile(file))
    }
    setContextStore((prev) => ({ ...prev, [categoryId]: [...parsed, ...(prev[categoryId] || [])] }))
    await syncToServer(parsed)
  }

  const handleDrop = async (event, categoryId) => {
    event.preventDefault()
    event.stopPropagation()
    if (!event.dataTransfer?.files?.length) return
    setStatus('Parsing dropped files...')
    await addFiles(event.dataTransfer.files, categoryId)
    setStatus('Files ingested into category')
  }

  const handleUpload = async (event) => {
    const files = event.target.files
    if (!files?.length) return
    setStatus('Processing uploaded files...')
    await addFiles(files, event.target.dataset.category || activeTab)
  }

  const clearCategory = (id) => {
    setContextStore((prev) => ({ ...prev, [id]: [] }))
    setStatus('Category cleared')
  }

  const currentItems = contextStore[activeTab] || []
  const totalItems = Object.values(contextStore).reduce((sum, arr) => sum + (arr?.length || 0), 0)

  return (
    <div className="min-h-screen bg-[#090D1A] text-slate-100">
      <div className="max-w-7xl mx-auto px-6 py-8">
        <header className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Enterprise Ingestion Console</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Dynamic Categorized Data Ingestion Suite</h1>
            <p className="mt-2 text-sm text-slate-400 max-w-2xl">Organize university, market, and competency data into premium context clusters, then sync them into the grounded server pipeline.</p>
          </div>
          <div className="grid grid-cols-3 gap-3 w-full md:w-auto">
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Density</p>
              <p className="mt-2 text-xl font-semibold text-[#06B6D4]">{telemetry.density}%</p>
            </div>
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Core Temp</p>
              <p className="mt-2 text-xl font-semibold text-[#6366F1]">{telemetry.temperature}�C</p>
            </div>
            <div className="rounded-3xl border border-slate-800/70 bg-[#07101F]/80 p-4 text-center">
              <p className="text-xs uppercase text-slate-500">Cluster Health</p>
              <p className={`mt-2 text-xl font-semibold ${telemetry.clusterHealth === 'NOMINAL' ? 'text-[#06B6D4]' : 'text-rose-400'}`}>{telemetry.clusterHealth}</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-[2fr_1fr] gap-6">
          <section className="space-y-6">
            <div className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-4">
              <div className="flex gap-3 overflow-auto pb-3 mb-4">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveTab(category.id)}
                    className={`whitespace-nowrap rounded-2xl px-4 py-2 text-sm font-medium transition ${activeTab === category.id ? 'bg-[#0f172a] border border-[#6366F1]/40 text-[#06B6D4]' : 'text-slate-400 hover:text-white'}`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>

              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => handleDrop(e, activeTab)}
                className="min-h-[280px] rounded-3xl border border-dashed border-slate-700/80 bg-[#081323]/90 p-8 text-center flex flex-col items-center justify-center text-slate-400"
              >
                <UploadCloud className="w-14 h-14 text-[#06B6D4] mb-4" />
                <p className="text-lg font-semibold text-white">Drop files to ingest</p>
                <p className="text-sm mt-2 max-w-xl">Drop text, CSV, or structured files to auto-convert them into the selected category metadata stream.</p>
                <button
                  type="button"
                  className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0d1221] border border-[#06B6D4]/20 px-5 py-2 text-sm text-[#06B6D4]"
                  onClick={() => { fileInputRef.current.dataset.category = activeTab; fileInputRef.current.click() }}
                >
                  Upload files
                </button>
                <input ref={fileInputRef} type="file" className="hidden" multiple data-category={activeTab} onChange={handleUpload} />
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Category preview</p>
                  <h2 className="mt-2 text-xl font-semibold text-white">{categories.find((item) => item.id === activeTab).label}</h2>
                </div>
                <button
                  className="rounded-full bg-[#0d1221] px-4 py-2 text-sm text-[#06B6D4] border border-[#06B6D4]/20"
                  onClick={() => clearCategory(activeTab)}
                >
                  Clear
                </button>
              </div>
              <div className="space-y-4 max-h-[360px] overflow-auto">
                {currentItems.length ? currentItems.map((entry, index) => (
                  <div key={`${entry.name}-${index}`} className="rounded-3xl border border-slate-800/40 bg-[#09101f] p-4">
                    <div className="flex items-center justify-between gap-3 mb-3">
                      <div>
                        <p className="text-sm font-semibold text-white">{entry.name}</p>
                        <p className="text-xs text-slate-500">{(entry.type || 'text/plain').toUpperCase()}</p>
                      </div>
                      <p className="text-xs text-slate-400">{entry.size} bytes</p>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-300 line-clamp-4">{entry.text}</p>
                  </div>
                )) : (
                  <div className="rounded-3xl border border-dashed border-slate-700/60 bg-[#0b1220]/90 p-8 text-center text-slate-500">No items loaded for this category yet.</div>
                )}
              </div>
            </div>
          </section>

          <aside className="space-y-6">
            <div className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-5">
              <div className="flex items-center gap-3 text-slate-400 mb-4">
                <Database className="w-5 h-5 text-[#06B6D4]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Context cluster</p>
                  <p className="text-sm text-white">Local context persistence</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Active categories</span>
                  <span>{categories.filter((c) => (contextStore[c.id] || []).length).length}</span>
                </div>
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Total context items</span>
                  <span>{totalItems}</span>
                </div>
                <div className="h-2 rounded-full bg-[#09101f] border border-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#6366F1] to-[#06B6D4]" style={{ width: `${Math.min(100, totalItems * 10)}%` }} />
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-5">
              <div className="flex items-center gap-3 text-slate-400 mb-4">
                <Thermometer className="w-5 h-5 text-[#6366F1]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Telemetry</p>
                  <p className="text-sm text-white">Realtime ingestion metrics</p>
                </div>
              </div>
              <div className="space-y-4 text-sm text-slate-400">
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-[#08101b] p-3">
                    <p className="text-xs uppercase">Density</p>
                    <p className="mt-2 text-lg font-semibold text-[#06B6D4]">{telemetry.density}%</p>
                  </div>
                  <div className="rounded-2xl bg-[#08101b] p-3">
                    <p className="text-xs uppercase">Temp</p>
                    <p className="mt-2 text-lg font-semibold text-[#6366F1]">{telemetry.temperature}�C</p>
                  </div>
                </div>
                <div className="rounded-2xl bg-[#08101b] p-3">
                  <p className="text-xs uppercase">Cluster health</p>
                  <p className={`mt-2 text-lg font-semibold ${telemetry.clusterHealth === 'NOMINAL' ? 'text-[#06B6D4]' : 'text-rose-400'}`}>{telemetry.clusterHealth}</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-800/50 bg-[#07101F]/80 p-5">
              <div className="flex items-center gap-3 text-slate-400 mb-4">
                <Activity className="w-5 h-5 text-[#06B6D4]" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em]">Sync status</p>
                  <p className="text-sm text-white">{status}</p>
                </div>
              </div>
              <div className="rounded-2xl bg-[#08101b] p-4 text-sm text-slate-400">All ingestion events persist locally under <code className="text-[#06B6D4]">nexus_enterprise_context</code> and sync automatically to the API endpoint.</div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
