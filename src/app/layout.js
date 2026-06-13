import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import { Layers, Home, FilePlus, User } from 'lucide-react'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] })

export const metadata = {
  title: 'Nexus Enterprise — Career RAG',
  description: 'Premium enterprise RAG for career counselling',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#090D1A] text-slate-100">
        <div className="min-h-screen flex flex-col">
          <header className="w-full border-b border-slate-800/30 bg-[#05060A]/80 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">
              <Link href="/" className="flex items-center gap-3">
                <div className="p-2 rounded-2xl bg-[#08111d] border border-[#4f46e5]/20 shadow-[0_0_0_1px_rgba(99,102,241,0.08)]">
                  <Layers className="text-[#6366F1]" size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold tracking-wide">NEXUS ENTERPRISE</p>
                  <p className="text-xs text-slate-500">Executive AI Career Framework</p>
                </div>
              </Link>
              <nav className="flex items-center gap-3 flex-wrap">
                <Link href="/" className="rounded-2xl px-3 py-2 text-slate-300 hover:text-white hover:bg-[#111827]/80 transition">
                  <Home size={14} />
                </Link>
                <Link href="/ingest" className="rounded-2xl px-3 py-2 text-slate-300 hover:text-white hover:bg-[#111827]/80 transition">
                  <FilePlus size={14} />
                </Link>
                <Link href="/advisor" className="rounded-2xl px-3 py-2 text-slate-300 hover:text-white hover:bg-[#111827]/80 transition">
                  <User size={14} />
                </Link>
              </nav>
            </div>
          </header>
          <main className="flex-1 max-w-7xl mx-auto px-6 py-8 w-full">{children}</main>
        </div>
      </body>
    </html>
  )
}
