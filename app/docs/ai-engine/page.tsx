import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, BrainCircuit, Cpu, Eye, PencilRuler, Link as LinkIcon, FileCode } from 'lucide-react';

export default function AIEngineDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-amber-500/30 selection:text-amber-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-amber-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-rose-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/ai-engine" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-rose-500 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.15)]">
                <BrainCircuit className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">AI Engine</h1>
                <span className="text-xs text-gray-500">zeprabrowser/engine</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Documentation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all outline-none">
                  <LayoutGrid className="w-4 h-4 text-purple-500" /> Main Hub
                </Link>
                <Link href="/docs/ai-engine" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-amber-500 bg-gradient-to-r from-amber-500/20 to-transparent outline-none">
                  <BrainCircuit className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Features</a>
                <a href="#components" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Headers</a>
                <a href="#integration" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Extensibility</a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen">
          <div className="max-w-5xl mx-auto px-8 py-20 relative z-10">
            {/* Hero Section */}
            <header className="mb-24 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-full mb-8">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="text-sm text-gray-400">Experimental Subsystem</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
                <span className="bg-gradient-to-br from-amber-500 via-red-500 to-purple-500 bg-clip-text text-transparent">Zepra AI Engine</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Bringing deep neural reasoning, intent analysis, and automated accessibility right into the browser's application layer.</p>
            </header>

            {/* Core Intelligence */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Core Intelligence</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-amber-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center mb-6 relative z-10">
                    <Cpu className="w-7 h-7 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 relative z-10 text-white">Agentic Management</h3>
                  <p className="text-gray-400 text-sm relative z-10">Controls local inference processing and routes data to RipkaAI / VedAI subsystems for advanced computational operations when required.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-rose-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 flex items-center justify-center mb-6 relative z-10">
                    <Eye className="w-7 h-7 text-rose-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 relative z-10 text-white">Attention Manager</h3>
                  <p className="text-gray-400 text-sm relative z-10">Monitors user intent through DOM interactions, passively computing likely next steps and aggressively pre-rendering related components or fetching resources.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-indigo-500/20 flex items-center justify-center mb-6 relative z-10">
                    <PencilRuler className="w-7 h-7 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 relative z-10 text-white">Auto-Fill Intelligence</h3>
                  <p className="text-gray-400 text-sm relative z-10">Replaces simple regex-based form fillers with semantic-aware NLP reasoning to populate highly complicated, multi-step checkout processes locally.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6 relative z-10">
                    <LinkIcon className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 relative z-10 text-white">Browser Integration</h3>
                  <p className="text-gray-400 text-sm relative z-10">The engine is heavily hooked into the Zepra WebCore APIs, enabling it to intelligently rewrite DOM trees internally and offer UI enhancements instantly.</p>
                </div>
              </div>
            </section>

            {/* API Integrations */}
            <section id="components" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Key API Integrations</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-8">
                <div className="space-y-4">
                  <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#12121a]/50 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors">
                    <div className="flex gap-2 font-mono text-amber-500 whitespace-nowrap"><FileCode className="w-5 h-5" /> ai_engine.h</div>
                    <div className="text-sm text-gray-400 leading-relaxed">Main hub structure defining the interfaces that external scripts or WebCore subsystems will instantiate to perform neural computations. This abstracts whether the AI is handled natively or forwarded to a cloud endpoint.</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#12121a]/50 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors">
                    <div className="flex gap-2 font-mono text-amber-500 whitespace-nowrap"><FileCode className="w-5 h-5" /> ai_manager.h</div>
                    <div className="text-sm text-gray-400 leading-relaxed">Global singleton managing life cycles of different ML models securely in a dedicated low-priority background process. Controls resource quotas for RAM and GPU.</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#12121a]/50 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors">
                    <div className="flex gap-2 font-mono text-amber-500 whitespace-nowrap"><FileCode className="w-5 h-5" /> attention_manager.h</div>
                    <div className="text-sm text-gray-400 leading-relaxed">Subsystem that records micro-metrics of user behaviour locally, feeding anonymized heatmaps to an LSTM network to predict next navigation targets.</div>
                  </div>
                  <div className="flex flex-col md:flex-row gap-4 p-4 bg-[#12121a]/50 border border-white/5 rounded-xl hover:border-amber-500/30 transition-colors">
                    <div className="flex gap-2 font-mono text-amber-500 whitespace-nowrap"><FileCode className="w-5 h-5" /> auto_fill_manager.h</div>
                    <div className="text-sm text-gray-400 leading-relaxed">Translates standard web form labels using localized NLP and fetches corresponding credentials/profiles accurately in any language.</div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Core Engineering</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
