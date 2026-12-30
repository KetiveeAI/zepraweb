import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Puzzle, FileJson, Package, Server, Radio, MousePointerClick, ShieldAlert, Palette, Ban, EyeOff } from 'lucide-react';

export default function ExtensionsDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-purple-500/30 selection:text-purple-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-purple-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-cyan-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/extensions" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-[0_0_60px_rgba(168,85,247,0.15)]">
                <Puzzle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Extensions</h1>
                <span className="text-xs text-gray-500">zeprabrowser/extensions</span>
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
                <Link href="/docs/extensions" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-purple-500 bg-gradient-to-r from-purple-500/20 to-transparent outline-none">
                  <Puzzle className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#packs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Packs</a>
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">WebExtensions Design</a>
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
                <span className="bg-gradient-to-br from-purple-500 via-cyan-500 to-rose-500 bg-clip-text text-transparent">Extensions Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Zepra packs change how the browser looks and what pages load. Chrome extensions do not work in the beta.</p>
            </header>

            {/* Status of the beta */}
            <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-6 mb-16">
              <h2 className="text-lg font-semibold mb-2 text-amber-400">Chrome extensions do not work yet</h2>
              <p className="text-gray-300 text-sm">Zepra 0.1.0-beta has its own small format, called packs, described first. The WebExtensions runtime further down this page is a design. It is not in the beta: content scripts, background workers, toolbar popups and the chrome.* APIs are not available.</p>
            </div>

            {/* Packs */}
            <section id="packs" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Packs, in the Beta</h2>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Palette className="w-8 h-8 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Themes</h3>
                  <p className="text-gray-400 text-sm">A pack can set an accent color, backdrop, wallpaper, clock, font and layout. You can still change each one yourself.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Ban className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Block and Allow Rules</h3>
                  <p className="text-gray-400 text-sm">A pack can stop pages from loading scripts, pictures, frames and requests from addresses it lists. Allow rules are exceptions and always win.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-pink-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-pink-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <EyeOff className="w-8 h-8 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Hidden Parts and Site Styles</h3>
                  <p className="text-gray-400 text-sm">A pack can hide parts of a page with CSS selectors, or add its own style sheet to a site.</p>
                </div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-8">
                <p className="text-gray-400 text-sm mb-4">A pack is a folder with a <code className="text-purple-300">pack.zepra</code> text file. It never runs code, and it cannot read pages, cookies, history or passwords.</p>
                <ol className="list-decimal pl-5 space-y-2 text-gray-400 text-sm">
                  <li>Open <strong className="text-white">Extensions</strong> (<code className="text-purple-300">zepra://extensions</code>) from the sidebar or the menu.</li>
                  <li>Press <strong className="text-white">Load unpacked</strong> and choose the folder.</li>
                  <li>After you change a file, press <strong className="text-white">Reload</strong> on the pack, then reload open pages.</li>
                </ol>
                <p className="text-gray-400 text-sm mt-4">The <a href="https://github.com/ketiveezepra/Zepra/blob/main/resources/extensions/README.md" target="_blank" rel="noreferrer" className="text-purple-400 hover:text-purple-300 underline">pack format</a> and a sample pack are in the Zepra source.</p>
              </div>
            </section>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">WebExtensions Design (Not in the Beta)</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <FileJson className="w-8 h-8 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Manifest Parsing</h3>
                  <p className="text-gray-400 text-sm">Design: validate `manifest.json` definitions, extracting permissions, background scripts, and declarative net requests.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Package className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Content Scripts</h3>
                  <p className="text-gray-400 text-sm">Design: run extension scripts on chosen pages, in a JavaScript context apart from the page&apos;s own.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-pink-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-pink-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Server className="w-8 h-8 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Service Workers</h3>
                  <p className="text-gray-400 text-sm">Design: event-driven background scripts that sleep and wake. The beta has no service workers, for extensions or for pages.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-indigo-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Radio className="w-8 h-8 text-indigo-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">IPC Messaging</h3>
                  <p className="text-gray-400 text-sm">Design: offer `chrome.runtime.sendMessage` and `chrome.tabs.sendMessage` over native IPC channels.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <MousePointerClick className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Browser Action UI</h3>
                  <p className="text-gray-400 text-sm">Design: toolbar popups, context menus and option pages.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <ShieldAlert className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">API Emulation</h3>
                  <p className="text-gray-400 text-sm">Design: match the WebExtensions APIs of Chromium, so that existing extensions could run.</p>
                </div>
              </div>
            </section>

            {/* Architecture Execution */}
            <section id="architecture" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Execution Contexts (Design)</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(168,85,247,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                  <span className="text-purple-500 font-bold">Isolated Context Boundaries</span>           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">┌────────────────┐</span>         <span className="text-gray-600">┌────────────────┐</span>        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">│</span> <span className="text-rose-400 font-bold">Web Page DOM  </span> <span className="text-gray-600">│</span>         <span className="text-gray-600">│</span> <span className="text-cyan-400 font-bold">Content Script </span><span className="text-gray-600">│</span>        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">│</span>  <span className="text-gray-500">(window)</span>      <span className="text-gray-600">│</span><span className="text-gray-400">─────────▶</span><span className="text-gray-600">│</span>  <span className="text-gray-500">(chrome.runtime)</span><span className="text-gray-600">│</span>        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">└────────────────┘</span>         <span className="text-gray-600">└──────┬─────────┘</span>        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>      <span className="text-gray-500">Normal JS Realm</span>            <span className="text-gray-500">Isolated JS Realm</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                         <span className="text-gray-600">│</span>              <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└─────────────────────────────────────────│──────────────┘</span><br/>
                                          <span className="text-gray-600">▼</span> <span className="text-amber-400 font-bold">IPC Messaging</span><br/>
<span className="text-gray-600">┌─────────────────────────────────────────▼──────────────┐</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌──────────────────────────────────────────────┐</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>              <span className="text-fuchsia-400 font-bold">Background Worker</span>               <span className="text-gray-600">│</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span> <span className="text-gray-500">(chrome.tabs, chrome.storage, chrome.alarms)</span> <span className="text-gray-600">│</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">└─────────┬───────────────────────────┬────────┘</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>            <span className="text-gray-600">│</span>                           <span className="text-gray-600">│</span>               <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌─────────▼────────┐</span>         <span className="text-gray-600">┌────────▼────────┐</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>   <span className="text-emerald-400 font-bold">Toolbar Popup</span>  <span className="text-gray-600">│</span>         <span className="text-gray-600">│</span> <span className="text-blue-400 font-bold">Native APIs</span>     <span className="text-gray-600">│</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">└──────────────────┘</span>         <span className="text-gray-600">└─────────────────┘</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                 <span className="text-gray-500">Extension Process</span>                      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Extensions Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
