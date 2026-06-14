'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowLeft, Send, User, Activity, GraduationCap, Plus, MessageSquare, Trash2, Database } from 'lucide-react';

export default function PremiumAdvisorTerminal() {
  const [conversations, setConversations] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);
  const [studentQuery, setStudentQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [latencyTime, setLatencyTime] = useState('0ms');
  const [statusMsg, setStatusMsg] = useState('Workspace Synchronized');

  // Load chats from Local Storage on mount
  useEffect(() => {
    const savedChats = localStorage.getItem('nexus_chats');
    if (savedChats) {
      const parsed = JSON.parse(savedChats);
      setConversations(parsed);
      if (parsed.length > 0) setActiveChatId(parsed[0].id);
    } else {
      // Create a default starter chat thread
      const starterId = 'chat_' + Date.now();
      const starterChat = [{ id: starterId, title: 'Initial Consultation', messages: [] }];
      setConversations(starterChat);
      setActiveChatId(starterId);
      localStorage.setItem('nexus_chats', JSON.stringify(starterChat));
    }
  }, []);

  // Save chats helper
  const saveToLocalStorage = (updatedConversations) => {
    setConversations(updatedConversations);
    localStorage.setItem('nexus_chats', JSON.stringify(updatedConversations));
  };

  // Create New Chat Thread
  const handleCreateNewChat = () => {
    const newId = 'chat_' + Date.now();
    const newChat = {
      id: newId,
      title: `Session Node #${conversations.length + 1}`,
      messages: []
    };
    const updated = [newChat, ...conversations];
    saveToLocalStorage(updated);
    setActiveChatId(newId);
  };

  // Delete Chat Thread
  const handleDeleteChat = (idToDelete, e) => {
    e.stopPropagation();
    const updated = conversations.filter(c => c.id !== idToDelete);
    if (updated.length === 0) {
      const starterId = 'chat_' + Date.now();
      const starterChat = [{ id: starterId, title: 'Initial Consultation', messages: [] }];
      saveToLocalStorage(starterChat);
      setActiveChatId(starterId);
    } else {
      saveToLocalStorage(updated);
      if (activeChatId === idToDelete) setActiveChatId(updated[0].id);
    }
  };

  // Dispatch Query Execution Pipeline
  const handleAskCounsellor = async () => {
    if (!studentQuery.trim() || !activeChatId) return;
    
    setIsProcessing(true);
    setStatusMsg('Executing Retrieval Matrix...');
    const startTime = performance.now();

    // Optimistically update UI with student message
    const currentChat = conversations.find(c => c.id === activeChatId);
    const updatedMessages = [...currentChat.messages, { role: 'user', content: studentQuery }];
    
    let updatedConversations = conversations.map(c => 
      c.id === activeChatId ? { ...c, messages: updatedMessages, title: studentQuery.substring(0, 24) + '...' } : c
    );
    setConversations(updatedConversations);
    const queryPayload = studentQuery;
    setStudentQuery('');

    try {
      const res = await fetch('/api/rag', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: queryPayload })
      });
      const data = await res.json();
      const endTime = performance.now();
      setLatencyTime(`${Math.round(endTime - startTime)}ms`);

      if (data.payloadResponse) {
        const finalMessages = [...updatedMessages, { role: 'assistant', content: data.payloadResponse }];
        updatedConversations = conversations.map(c => 
          c.id === activeChatId ? { ...c, messages: finalMessages } : c
        );
        saveToLocalStorage(updatedConversations);
        setStatusMsg('Response Ingested');
      } else {
        const errMessages = [...updatedMessages, { role: 'assistant', content: `Pipeline Exception: ${data.error}` }];
        saveToLocalStorage(conversations.map(c => c.id === activeChatId ? { ...c, messages: errMessages } : c));
        setStatusMsg('Inference Blocked');
      }
    } catch {
      setStatusMsg('Gateway Fault');
    } finally {
      setIsProcessing(false);
    }
  };

  const activeConversation = conversations.find(c => c.id === activeChatId) || { messages: [] };

  return (
    <div className="min-h-screen bg-[#090D16] text-slate-200 flex flex-col font-sans antialiased selection:bg-emerald-500 selection:text-white">
      
      {/* Dynamic Network Geometric Background Graphic lines styling */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

      {/* Top Luxury Nav Bar */}
      <header className="border-b border-slate-800/60 bg-[#0F1524]/90 backdrop-blur-md px-8 py-4 flex items-center justify-between sticky top-0 z-50 shadow-md">
        <div className="flex items-center gap-3">
          <Link href="/" className="p-2 hover:bg-slate-800 border border-transparent hover:border-slate-700/60 rounded-xl text-slate-400 hover:text-white transition-all"><ArrowLeft className="w-4 h-4" /></Link>
          <div className="flex items-center gap-2 border-l border-slate-800 pl-3">
            <GraduationCap className="w-5 h-5 text-emerald-400" />
            <h1 className="text-xs font-bold tracking-widest font-mono uppercase text-slate-100">
              CAREER<span className="text-emerald-400">NEXUS</span> <span className="text-slate-500 font-light">// COUNSEL_DESK</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-2 font-mono text-[10px] text-slate-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-900">
            Latency Metric: <span className="text-emerald-400 font-bold">{latencyTime}</span>
          </div>
          <div className="text-xs font-mono text-slate-300 bg-emerald-950/20 border border-emerald-900/40 px-4 py-2 rounded-xl">
            Pipeline: <span className="text-emerald-400 font-bold">{statusMsg}</span>
          </div>
        </div>
      </header>

      {/* Corporate Dashboard Multi-Panel Split Window Workspace */}
      <div className="flex-1 w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-0 overflow-hidden relative z-10">
        
        {/* Left Side View: Chat Session History Node Threads */}
        <aside className="md:col-span-3 border-r border-slate-800/50 bg-[#0C1220]/60 p-4 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <button
              onClick={handleCreateNewChat}
              className="w-full bg-gradient-to-r from-emerald-600/10 to-teal-600/10 hover:from-emerald-600/20 hover:to-teal-600/20 text-emerald-400 border border-emerald-500/20 font-medium py-3 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" /> New Session Node
            </button>

            <div className="space-y-1 overflow-y-auto max-h-[460px] pr-1">
              <span className="block text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest px-2 mb-2">ACTIVE SESSION NODES</span>
              {conversations.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`group w-full flex items-center justify-between px-3 py-3 rounded-xl text-xs font-medium tracking-wide cursor-pointer border transition-all duration-200 ${
                    activeChatId === chat.id
                      ? 'bg-[#1E293B] border-slate-700/60 text-emerald-400 shadow-sm'
                      : 'bg-transparent border-transparent text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <MessageSquare className={`w-3.5 h-3.5 flex-shrink-0 ${activeChatId === chat.id ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className="truncate pr-2 font-sans">{chat.title}</span>
                  </div>
                  <button
                    onClick={(e) => handleDeleteChat(chat.id, e)}
                    className="opacity-0 group-hover:opacity-100 text-slate-500 hover:text-rose-400 p-1 rounded transition-all"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <Link href="/ingest" className="w-full bg-slate-900/60 hover:bg-slate-900 border border-slate-800 p-3 rounded-xl flex items-center gap-2.5 transition-all text-xs text-slate-400 hover:text-slate-200 group">
            <Database className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 transition-colors" />
            <div className="text-left font-sans">
              <span className="block font-bold text-[10px] uppercase text-slate-400">Context Storage</span>
              <span className="text-[10px] text-slate-500">Inject raw parameters</span>
            </div>
          </Link>
        </aside>

        {/* Right Side View: Main Frame Interface Stream Workspace */}
        <section className="md:col-span-9 p-6 flex flex-col justify-between min-h-[560px]">
          
          {/* Main Visual Message Board Output */}
          <div className="flex-1 overflow-y-auto mb-6 bg-[#111827]/40 border border-slate-800/40 rounded-2xl p-6 shadow-inner space-y-4 max-h-[460px] min-h-[420px]">
            {activeConversation.messages && activeConversation.messages.length > 0 ? (
              activeConversation.messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex gap-4 p-4 rounded-2xl border transition-all ${
                    msg.role === 'user'
                      ? 'bg-[#1E293B]/40 border-slate-800/60'
                      : 'bg-[#1E293B] border-emerald-500/10 shadow-md shadow-emerald-950/5'
                  }`}
                >
                  <div className={`p-2 rounded-xl h-fit border ${
                    msg.role === 'user' 
                      ? 'bg-slate-900 border-slate-800 text-slate-400' 
                      : 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                  }`}>
                    {msg.role === 'user' ? <User className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <span className="block text-[10px] font-mono tracking-widest font-bold text-slate-500 uppercase">
                      {msg.role === 'user' ? 'STUDENT_INPUT_PARAMETER' : 'ALIGNMENT_MATRIX_RESPONSE'}
                    </span>
                    <p className="text-slate-200 text-sm leading-relaxed whitespace-pre-wrap font-sans">
                      {msg.content}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 tracking-wide text-xs uppercase space-y-4 font-mono py-12">
                <div className="relative flex items-center justify-center">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <GraduationCap className="w-6 h-6 animate-pulse" />
                  </div>
                </div>
                <div className="text-center space-y-1">
                  <p className="text-slate-400 font-bold text-xs tracking-widest uppercase">Nexus Advisor Engine Live</p>
                  <p className="text-[11px] text-slate-600 font-sans normal-case max-w-xs">Ask career vectors, university alignments, or tech roadmaps synced inside the local memory matrix.</p>
                </div>
              </div>
            )}
          </div>

          {/* Luxury Floating Input Dashboard Interface */}
          <div className="relative bg-[#0C1220] border border-slate-800 rounded-2xl p-2 flex items-center transition-all focus-within:border-emerald-500/40 shadow-xl shadow-slate-950/30">
            <input
              type="text"
              value={studentQuery}
              onChange={(e) => setStudentQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAskCounsellor()}
              className="w-full bg-transparent pl-4 pr-36 py-4 text-xs text-slate-200 focus:outline-none placeholder-slate-600 font-sans"
              placeholder="Query tailored roadmaps matching your active knowledge base data rules..."
            />
            <button
              disabled={isProcessing}
              onClick={handleAskCounsellor}
              className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-semibold px-6 rounded-xl text-xs tracking-wider uppercase transition-all duration-300 shadow-md shadow-emerald-500/10 disabled:opacity-30"
            >
              {isProcessing ? 'COMPUTING...' : 'DISPATCH'}
            </button>
          </div>

        </section>
      </div>
    </div>
  );
}