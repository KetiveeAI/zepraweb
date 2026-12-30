import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Cpu, Activity, HardDrive, MemoryStick, Zap, Clock, Power } from 'lucide-react';

export default function PlatformDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-slate-500/30 selection:text-slate-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-slate-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-gray-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/platform" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-400 to-gray-600 flex items-center justify-center shadow-[0_0_60px_rgba(148,163,184,0.15)]">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Platform</h1>
                <span className="text-xs text-gray-500">zeprabrowser/platform</span>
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
                <Link href="/docs/platform" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-slate-400 bg-gradient-to-r from-slate-500/20 to-transparent outline-none">
                  <Cpu className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#systems" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Supported Systems</a>
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Abstractions</a>
                <a href="#integration" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">NeolyxOS Integration</a>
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
                <span className="bg-gradient-to-br from-slate-300 via-slate-400 to-slate-600 bg-clip-text text-transparent">Platform Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">How Zepra meets the operating system. The beta runs on Linux. The NeolyxOS port has started, but the browser does not run there yet.</p>
            </header>

            {/* Supported systems */}
            <section id="systems" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Supported Systems</h2>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-slate-500/10 rounded-2xl p-8">
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-400">
                  <li><strong className="text-white">Linux, x86-64:</strong> Ubuntu 24.04, Debian 13 or newer, as a .deb or an AppImage. Zepra Browser 0.1.0-beta is due on 1 January 2027 at 00:00 IST.</li>
                  <li><strong className="text-white">Windows and macOS:</strong> packages come later.</li>
                  <li><strong className="text-white">NeolyxOS:</strong> parts of the port exist and are tested on Linux. The browser itself (HTML, CSS and JavaScript) does not run on NeolyxOS yet.</li>
                  <li><strong className="text-white">Needed:</strong> 4 GB of memory and OpenGL 2.0. FFmpeg is needed for some video formats.</li>
                </ul>
              </div>
            </section>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Core Abstractions</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-slate-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-slate-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Activity className="w-8 h-8 text-slate-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Threads</h3>
                  <p className="text-gray-400 text-sm">Network requests run on a limited set of threads, and web workers run beside the page. Page scripts and layout share the main thread.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-gray-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-gray-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <HardDrive className="w-8 h-8 text-gray-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">File IO</h3>
                  <p className="text-gray-400 text-sm">A shared file layer, zepra::os, is written for Linux and NeolyxOS. The browser does not use it everywhere yet.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-zinc-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-zinc-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <MemoryStick className="w-8 h-8 text-zinc-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Shared Memory (SHM)</h3>
                  <p className="text-gray-400 text-sm">Not in the beta. Pages run in the browser&apos;s own process, so there is no page process to share memory with.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-neutral-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-neutral-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Zap className="w-8 h-8 text-neutral-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Event Loops</h3>
                  <p className="text-gray-400 text-sm">The main loop sleeps until input, a finished download, an animation or a timer needs a new frame. An idle window uses little CPU.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-stone-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-stone-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Clock className="w-8 h-8 text-stone-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Time & Clocks</h3>
                  <p className="text-gray-400 text-sm">Monotonic timers, high-resolution performance counters for `performance.now()`, and timezones.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-slate-600/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-slate-600/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Power className="w-8 h-8 text-slate-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Background Tabs</h3>
                  <p className="text-gray-400 text-sm">Tabs idle for 10 minutes are unloaded, and load again when you return. Tabs with text you typed are kept.</p>
                </div>
              </div>
            </section>

            {/* Pipeline Integration */}
            <section id="integration" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">NeolyxOS Integration</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <p className="text-gray-400 text-sm mb-6">This is where the port is heading. The zepra::os layer below is written and tested, but the browser does not go through it everywhere yet.</p>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-slate-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(148,163,184,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-slate-400 font-bold">ZepraBrowser Core</span>                   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-500">(webCore / ZepraScript / networking / media)</span>          <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span> <span className="text-zinc-400 font-bold">#include &lt;zepra/os/...&gt;</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                 <span className="text-slate-400 font-bold">zepra::os layer</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-500">files, time, memory, threads, TCP, DNS, random</span>         <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────┬─────────────────────────────┬───────────┘</span><br/>
               <span className="text-gray-600">│</span>                             <span className="text-gray-600">│</span><br/>
       <span className="text-gray-500 font-bold">#if ZEPRA_OS_NEOLYX</span>           <span className="text-gray-500 font-bold">#if ZEPRA_OS_LINUX</span><br/>
               <span className="text-gray-600">▼</span>                             <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────┐</span> <span className="text-gray-600">┌───────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-400 font-bold">Neolyx Specific Backends</span>  <span className="text-gray-600">│</span> <span className="text-gray-600">│</span>   <span className="text-gray-400 font-bold">POSIX/Linux Backends</span>    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-500">os_neolyx.cpp</span>              <span className="text-gray-600">│</span> <span className="text-gray-600">│</span> <span className="text-gray-500">os_posix.cpp</span>              <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-500">one thread only</span>             <span className="text-gray-600">│</span> <span className="text-gray-600">│</span> <span className="text-gray-500">POSIX calls</span>               <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────┬─────────────────────┘</span> <span className="text-gray-600">└─────┬─────────────────────┘</span><br/>
       <span className="text-gray-600">│</span>                             <span className="text-gray-600">│</span><br/>
       <span className="text-gray-600">▼</span>                             <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                     <span className="text-emerald-400 font-bold">Host Kernel</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Platform Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
