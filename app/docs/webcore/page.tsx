import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Globe, LayoutGrid, Network, Code, FileJson, Palette, LayoutTemplate, Monitor, Paintbrush } from 'lucide-react';

export default function WebCoreDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-blue-500/30 selection:text-blue-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-blue-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-cyan-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/webcore" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.15)]">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">webCore</h1>
                <span className="text-xs text-gray-500">zeprabrowser/webCore</span>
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
                <Link href="/docs/webcore" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-blue-500 bg-gradient-to-r from-blue-500/20 to-transparent outline-none">
                  <Globe className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#pipeline" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Pipeline</a>
                <a href="#components" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Modules</a>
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
                <span className="bg-gradient-to-br from-blue-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">webCore Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The heart of ZepraBrowser's rendering logic. Handles HTML parsing, DOM tree construction, CSS calculations, layout, and the Web APIs that scripts use.</p>
            </header>

            {/* Status of the beta */}
            <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 mb-16">
              <h2 className="text-lg font-semibold mb-2 text-white">In Zepra 0.1.0-beta</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-400 text-sm">
                <li>Layout: flexbox, grid, tables, custom properties, media queries, and web and variable fonts.</li>
                <li>Effects: 3D transforms, clip-path, masks, filters, blend modes, transitions and animations.</li>
                <li>109 of the project&apos;s 120 page-comparison cases match Chrome (December 2026).</li>
                <li>Not supported yet: subgrid, masonry layout, and CSS filters that point to an SVG filter.</li>
              </ul>
            </div>

            {/* Pipeline Architecture ASCII */}
            <section id="pipeline" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Standard Rendering Pipeline</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(59,130,246,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono bg-transparent p-0 m-0 leading-relaxed">
<span className="text-cyan-400 font-bold">Byte Stream (Network)</span><br/>
         <span className="text-gray-600">│</span><br/>
         <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌───────────────────┐</span>    <span className="text-gray-600">┌───────────────────┐</span><br/>
<span className="text-gray-600">│</span>   <span className="text-blue-500 font-bold">HTML Parser</span>     <span className="text-gray-600">│</span>    <span className="text-gray-600">│</span>   <span className="text-emerald-400 font-bold">CSS Parser</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└─────────┬─────────┘</span>    <span className="text-gray-600">└─────────┬─────────┘</span><br/>
          <span className="text-gray-600">│</span>                        <span className="text-gray-600">│</span><br/>
          <span className="text-gray-600">▼</span> <span className="text-gray-500">(DOM Tree)</span>             <span className="text-gray-600">▼</span> <span className="text-gray-500">(CSS Rules)</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>              <span className="text-rose-400 font-bold">Style Attachment</span>              <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────┬─────────────────────┘</span><br/>
                       <span className="text-gray-600">│</span> <span className="text-gray-500">(Styled DOM)</span><br/>
                       <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>               <span className="text-purple-400 font-bold">Layout Engine</span>                <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────┬─────────────────────┘</span><br/>
                       <span className="text-gray-600">│</span> <span className="text-gray-500">(Box Models)</span><br/>
                       <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>             <span className="text-fuchsia-400 font-bold">Paint / Compositing</span>            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────┬─────────────────────┘</span><br/>
                       <span className="text-gray-600">│</span> <span className="text-gray-500">(Draw Calls)</span><br/>
                       <span className="text-gray-600">▼</span><br/>
<span className="text-amber-400 font-bold">Handed over to NXRender (C++), which draws with OpenGL</span>
                </pre>
              </div>
            </section>

            {/* Internal Modules */}
            <section id="components" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Internal Modules</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Code className="w-8 h-8 text-blue-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">dom/</h3>
                  <p className="text-gray-400 text-sm">Implementation of HTML Node, Element, Document, and EventTarget abstractions.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <FileJson className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">html/</h3>
                  <p className="text-gray-400 text-sm">HTML tokenizer, tree builder and the classes of the HTML elements.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Palette className="w-8 h-8 text-rose-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">css/</h3>
                  <p className="text-gray-400 text-sm">CSS parsing, selector matching, the cascade, media queries and animations.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <LayoutTemplate className="w-8 h-8 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">browser/</h3>
                  <p className="text-gray-400 text-sm">Block, inline, flex, grid and table layout, and the painting of borders, shadows, gradients and SVG.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Monitor className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">rendering/</h3>
                  <p className="text-gray-400 text-sm">Fonts: loading web fonts, WOFF2 decoding and the settings of variable fonts.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Paintbrush className="w-8 h-8 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">scripting/</h3>
                  <p className="text-gray-400 text-sm">The Web APIs that JavaScript sees: DOM, fetch, canvas, WebGL, storage, workers and media.</p>
                </div>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser webCore Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
