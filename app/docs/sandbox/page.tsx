import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Shield, UserMinus, Lock, ShieldAlert, FileX } from 'lucide-react';

export default function SandboxDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-red-500/30 selection:text-red-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-red-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-orange-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/sandbox" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 to-orange-500 flex items-center justify-center shadow-[0_0_60px_rgba(220,38,38,0.15)]">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Sandbox</h1>
                <span className="text-xs text-gray-500">zeprabrowser/sandbox</span>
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
                <Link href="/docs/sandbox" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-red-500 bg-gradient-to-r from-red-500/20 to-transparent outline-none">
                  <Shield className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#defense" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Defense Mechanisms</a>
                <a href="#ipc" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">IPC Bridging</a>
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
                <span className="bg-gradient-to-br from-red-500 via-orange-500 to-emerald-500 bg-clip-text text-transparent">Sandbox Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The design for process isolation, privilege restriction and checked IPC in Zepra. None of it is in the beta yet.</p>
            </header>

            {/* Status of the beta */}
            <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-6 mb-16">
              <h2 className="text-lg font-semibold mb-2 text-amber-400">This is a design. The beta has no sandbox.</h2>
              <p className="text-gray-300 text-sm">In Zepra 0.1.0-beta, pages are not isolated in separate processes, and there is no operating system sandbox around them: no seccomp filter, no namespaces and no separate user IDs. A flaw in the engine could give a page the same access to your files that Zepra has. Nobody outside the project has audited Zepra. Keep another browser for banking, health, work accounts and anything else you could not afford to lose. A sandboxed process for pages is planned for 0.2.0-beta. This page describes the design.</p>
            </div>

            {/* Features */}
            <section id="defense" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Planned Defense Mechanisms</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-red-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-red-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500/20 to-orange-500/20 flex items-center justify-center mb-6">
                    <UserMinus className="w-7 h-7 text-red-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Unprivileged Accounts</h3>
                  <p className="text-gray-400 text-sm">Planned: renderer and GPU processes would run under restricted user IDs of their own, with no way to reach `root` or `sudo`.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-orange-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-orange-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-orange-500/20 to-yellow-500/20 flex items-center justify-center mb-6">
                    <Lock className="w-7 h-7 text-orange-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Chroot / Namespace Jails</h3>
                  <p className="text-gray-400 text-sm">Planned: the renderer would get its own mount, PID, network and IPC namespaces. It would see an empty filesystem instead of the real one.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-emerald-500/20 flex items-center justify-center mb-6">
                    <ShieldAlert className="w-7 h-7 text-amber-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Seccomp-BPF Filtering</h3>
                  <p className="text-gray-400 text-sm">Planned: a list of allowed system calls. A compromised renderer could not call `execve` or `ptrace`, because the kernel would stop the process.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 flex items-center justify-center mb-6">
                    <FileX className="w-7 h-7 text-emerald-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Capabilities Dropping</h3>
                  <p className="text-gray-400 text-sm">Planned: child processes would drop capabilities such as `CAP_SYS_ADMIN` and `CAP_NET_RAW`, so they could not open raw sockets or run administrative commands.</p>
                </div>
              </div>
            </section>

            {/* Pipeline Integration */}
            <section id="ipc" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Planned IPC Bridging</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-red-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(220,38,38,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-rose-400 font-bold">Compromised Web Content (RCE in ZepraScript/WebCore)</span><br/>
         <span className="text-gray-600">│</span><br/>
         <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                  <span className="text-red-500 font-bold">Renderer Process</span>                      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-500">[Namespace Jail] [Seccomp-BPF] [Dropped Caps]</span>         <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-amber-400 font-bold">IPC Broker</span>                          <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-500">Validates all requests:</span>                               <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-emerald-400 font-bold">1. Does this origin have camera permissions?</span>          <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-emerald-400 font-bold">2. Is this network request allowed by CSP/CORS?</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-red-400 font-bold">3. Reject arbitrary file read (`/etc/passwd`)!</span>        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>            <span className="text-cyan-400 font-bold">Browser Process (Privileged)</span>                <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-500">Executes safe requests via Native OS API</span>               <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Sandbox Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
