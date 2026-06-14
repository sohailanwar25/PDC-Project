'use client';
import Link from 'next/link';
import { Sparkles, Shield, Cpu, ArrowRight, GraduationCap, Building2, Terminal } from 'lucide-react';

export default function MarketingLandingPage() {
  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Navbar */}
      <nav className="max-w-7xl w-full mx-auto px-8 py-6 flex items-center justify-between border-b border-slate-800/60">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-sm font-bold tracking-wider text-slate-100 uppercase">CAREER<span className="text-emerald-400">NEXUS</span></span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/advisor" className="text-xs font-medium text-slate-400 hover:text-white transition-colors">Advisor Portal</Link>
          <Link href="/ingest" className="text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-lg text-emerald-400 hover:border-emerald-500/40 transition-colors">Admin Console</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 max-w-5xl mx-auto px-6 pt-20 pb-16 text-center space-y-8 flex flex-col justify-center items-center">
        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-medium text-emerald-400 font-mono">
          <Sparkles className="w-3.5 h-3.5" /> ENTERPRISE-GRADE RAG PIPELINE v2.0
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white max-w-3xl leading-[1.15]">
          Empower Students with <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">Retrieval-Augmented</span> Career Intelligence.
        </h1>
        
        <p className="text-slate-400 text-base md:text-lg max-w-2xl leading-relaxed">
          An production-ready knowledge processing ecosystem mapped to dynamically shard local market trends, university curriculum datasets, and corporate hiring parameters via elite Llama 3.3 models.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
          <Link href="/advisor" className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold px-8 py-4 rounded-xl text-sm tracking-wider uppercase transition-all duration-300 shadow-lg shadow-emerald-500/10 flex items-center justify-center gap-2 group">
            Launch Advisor Portal <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/ingest" className="w-full sm:w-auto bg-slate-800/50 hover:bg-slate-800 border border-slate-700/80 text-slate-300 font-semibold px-8 py-4 rounded-xl text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2">
            Configure Vector Data
          </Link>
        </div>

        {/* Feature Grid Architecture Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full pt-16">
          <div className="bg-[#1E293B]/60 border border-slate-800/60 p-6 rounded-2xl text-left space-y-3">
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl w-fit text-emerald-400"><Cpu className="w-5 h-5" /></div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Contextual Ingestion</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Dynamic token extraction pipeline that binds raw institutional structures directly into live LLM context graphs without index drops.</p>
          </div>
          <div className="bg-[#1E293B]/60 border border-slate-800/60 p-6 rounded-2xl text-left space-y-3">
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl w-fit text-cyan-400"><Shield className="w-5 h-5" /></div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Zero Hallucination</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Strict context grounding parameters force the inference nodes to focus entirely on local sharded data for unmatched alignment precision.</p>
          </div>
          <div className="bg-[#1E293B]/60 border border-slate-800/60 p-6 rounded-2xl text-left space-y-3">
            <div className="p-2.5 bg-purple-500/10 border border-purple-500/20 rounded-xl w-fit text-purple-400"><Terminal className="w-5 h-5" /></div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-200">Llama 3.3 Inference</h3>
            <p className="text-xs text-slate-400 leading-relaxed">Utilizes advanced 70-billion parameter matrices hosted on Groq for execution telemetry operating under blazing sub-second rates.</p>
          </div>
        </div>
      </main>
    </div>
  );
}