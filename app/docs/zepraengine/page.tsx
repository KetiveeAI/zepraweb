import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, AppWindow, LayoutTemplate, Files, Compass, History, DownloadCloud, ShieldCheck } from 'lucide-react';

export default function ZepraEngineDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-emerald-500/30 selection:text-emerald-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-emerald-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-blue-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/zepraengine" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-[0_0_60px_rgba(16,185,129,0.15)]">
                <AppWindow className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">zepraEngine</h1>
                <span className="text-xs text-gray-500">zeprabrowser/zepraEngine</span>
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
                <Link href="/docs/zepraengine" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-emerald-500 bg-gradient-to-r from-emerald-500/20 to-transparent outline-none">
                  <AppWindow className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Systems</a>
                <a href="#architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Architecture</a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen">
          <div className="max-w-5xl mx-auto px-8 py-20 relative z-10">
            {/* Hero Section */}
            <header className="mb-24 text-center">
              <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
                <span className="bg-gradient-to-br from-emerald-500 via-blue-500 to-purple-500 bg-clip-text text-transparent">zepraEngine Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The browser around the web engine: its window, tabs, navigation, history, downloads and saved sessions.</p>
            </header>

            {/* Status of the beta */}
            <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-6 mb-16">
              <h2 className="text-lg font-semibold mb-2 text-amber-400">Multi-process Zepra is a design. It is not in the beta.</h2>
              <p className="text-gray-300 text-sm">In Zepra 0.1.0-beta, all tabs of a browser window run in one process. Pages are not isolated in separate processes, and there is no GPU process. The process diagram below is the plan. The browser window and tabs of the beta are built from <code>source/integration/</code> and <code>UI/</code>; <code>source/zepraEngine/</code> adds a few older parts.</p>
            </div>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Core Systems</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <LayoutTemplate className="w-8 h-8 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Browser Window</h3>
                  <p className="text-gray-400 text-sm">Draws the tabs, address bar and toolbar with NXRender, the project&apos;s own drawing library, instead of a system GUI toolkit.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Files className="w-8 h-8 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Tab Manager</h3>
                  <p className="text-gray-400 text-sm">Opens and closes tabs, and unloads those idle for 10 minutes. A tab with text you typed is kept.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-indigo-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Compass className="w-8 h-8 text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Navigation Controller</h3>
                  <p className="text-gray-400 text-sm">Follows links, redirects and page loads, and keeps the back and forward steps of each tab and its frames.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <History className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">History Manager</h3>
                  <p className="text-gray-400 text-sm">Keeps the pages you visited between sessions. After a crash, Zepra offers to reopen your tabs.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-sky-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-sky-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <DownloadCloud className="w-8 h-8 text-sky-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Download Manager</h3>
                  <p className="text-gray-400 text-sm">Saves files in the background and shows their progress in the browser.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-400/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-400/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <ShieldCheck className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Session Manager</h3>
                  <p className="text-gray-400 text-sm">Local and Guest accounts keep their data in separate folders. There are no private windows yet, and Guest data stays until you erase it.</p>
                </div>
              </div>
            </section>

            {/* Architecture Architecture */}
            <section id="architecture" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Planned Process Model</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(16,185,129,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-emerald-500 font-bold">zepraEngine (Main Process)</span>          <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                            <span className="text-gray-600">│</span>                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌───────────────┐</span>         <span className="text-gray-600">│</span>         <span className="text-gray-600">┌───────────────┐</span> <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span> <span className="text-blue-400 font-bold">Browser GUI</span>   <span className="text-gray-600">│</span><span className="text-gray-400">─────────┼─────────</span><span className="text-gray-600">│</span> <span className="text-indigo-400 font-bold">Navigation</span>    <span className="text-gray-600">│</span> <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">└───────────────┘</span>         <span className="text-gray-600">│</span>         <span className="text-gray-600">└───────────────┘</span> <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                            <span className="text-gray-600">│</span>                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-fuchsia-400 font-bold">IPC Router & Hub</span>                    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────┬───────────────────────────┘</span><br/>
                             <span className="text-gray-600">│</span><br/>
       <span className="text-emerald-400 font-bold">Multi-Process Comm (Pipes/Shared Memory)</span><br/>
<span className="text-gray-600">┌────────────────────────────▼───────────────────────────┐</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-600">┌─────────────┐</span>    <span className="text-gray-600">┌─────────────┐</span>    <span className="text-gray-600">┌─────────────┐</span>  <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-600">│</span> <span className="text-rose-400 font-bold">Render PID 1</span><span className="text-gray-600">│</span>    <span className="text-gray-600">│</span> <span className="text-rose-400 font-bold">Render PID 2</span><span className="text-gray-600">│</span>    <span className="text-gray-600">│</span> <span className="text-rose-400 font-bold">GPU Process</span> <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-600">└─────────────┘</span>    <span className="text-gray-600">└─────────────┘</span>    <span className="text-gray-600">└─────────────┘</span>  <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>               <span className="text-gray-500">Site-Isolated WebContents</span>                <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser zepraEngine Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
