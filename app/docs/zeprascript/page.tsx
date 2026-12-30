import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, BookOpen, Map, Cpu, BookText, Network, Folder } from 'lucide-react';
import PastVersionsButton from '@/components/docs/PastVersionsButton';

export default function ZepraScriptDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-indigo-500/30 selection:text-indigo-200 font-sans">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(99,102,241,0.15),transparent)]"></div>
        <div className="absolute top-1/4 left-1/4 w-[50rem] h-[50rem] bg-indigo-500/5 rounded-full blur-[200px] animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 right-1/4 w-[40rem] h-[40rem] bg-purple-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/zeprascript" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                <Blocks className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">ZepraScript</h1>
                <span className="text-xs text-gray-500">Zepra 0.1.0-beta</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Documentation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Home className="w-4 h-4 text-purple-500" /> Main Hub
                </Link>
                <Link href="/docs/zeprascript" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-indigo-500 bg-gradient-to-r from-indigo-500/20 to-transparent">
                  <Home className="w-4 h-4" /> Home
                </Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Cpu className="w-4 h-4" /> Architecture
                </Link>
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <BookText className="w-4 h-4" /> Integration Guide
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#whats-new" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">What&apos;s New</a>
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Features</a>
                <a href="#architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</a>
                <a href="#modules" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Modules</a>
              </div>
            </div>
            
            <div className="pt-4 border-t border-white/5">
              <PastVersionsButton slug="zeprascript" />
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen">
          <div className="max-w-5xl mx-auto px-8 py-20">
            {/* Hero Section */}
            <header className="mb-24 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-full mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-sm text-gray-400">Zepra 0.1.0-beta, due 1 January 2027</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
                <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">ZepraScript</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">The JavaScript engine of ZepraBrowser, written for this project. It has modules, classes, async functions, generators, proxies and workers, and passes 88.2 % of the test262 language tests.</p>
              <div className="flex gap-4 justify-center">
                <Link href="/docs/guide" className="px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:opacity-90 transition-opacity">
                  API Reference →
                </Link>
                <Link href="/docs/guide" className="px-6 py-3 bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-xl text-gray-300 hover:text-white transition-colors">
                  Quick Start
                </Link>
              </div>
            </header>

            {/* Stats */}
            <section className="mb-24">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-6 text-center shadow-[0_0_30px_rgba(99,102,241,0.15)] hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-2">88.2 %</div>
                  <div className="text-sm text-gray-500">of test262 tests pass</div>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-bold text-purple-400 mb-2">41,309</div>
                  <div className="text-sm text-gray-500">of 46,832 test262 tests</div>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-bold text-pink-400 mb-2">1,613</div>
                  <div className="text-sm text-gray-500">browser tests, all passed</div>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6 text-center hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-bold text-emerald-400 mb-2">0</div>
                  <div className="text-sm text-gray-500">test262 crashes or timeouts</div>
                </div>
              </div>
              <p className="text-center text-sm text-gray-500 mt-6">Measured in December 2026. The browser tests cover all of Zepra, not only the engine; two more tests need the live network and are switched off.</p>
            </section>

            {/* Limits of the beta */}
            <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-6 mb-24">
              <h2 className="text-lg font-semibold mb-2 text-amber-400">Not in the beta</h2>
              <ul className="list-disc pl-5 space-y-2 text-gray-300 text-sm">
                <li>No JIT runs. The source has JIT code, but nothing switches it on. Scripts run in the bytecode interpreter.</li>
                <li>Pages and workers have no WebAssembly. The source has an interpreter for it that is not connected to pages.</li>
                <li>Temporal, SharedArrayBuffer, decorators and <code>using</code> declarations are missing.</li>
              </ul>
            </div>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-12 text-white">Documentation</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Link href="/docs/guide" className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-8 block hover:-translate-y-2 hover:border-indigo-500/50 hover:shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                    <BookOpen className="w-7 h-7 text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">API Reference</h3>
                  <p className="text-gray-400 text-sm mb-4">How to use the engine from C++.</p>
                  <span className="text-indigo-400 text-sm font-medium">Explore →</span>
                </Link>
                <Link href="/docs/guide" className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-8 block hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center mb-6">
                    <BookText className="w-7 h-7 text-emerald-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Integration Guide</h3>
                  <p className="text-gray-400 text-sm mb-4">Step-by-step guide to embed ZepraScript.</p>
                  <span className="text-emerald-400 text-sm font-medium">Get Started →</span>
                </Link>
                <Link href="/docs/architecture" className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-8 block hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-amber-500/20 to-orange-500/20 flex items-center justify-center mb-6">
                    <Map className="w-7 h-7 text-amber-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Architecture</h3>
                  <p className="text-gray-400 text-sm mb-4">View the core architecture diagrams.</p>
                  <span className="text-amber-400 text-sm font-medium">View →</span>
                </Link>
              </div>
            </section>

            {/* Architecture ASCII */}
            {/* What's new */}
            <section id="whats-new" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-4 text-white">What&apos;s New</h2>
              <p className="text-center text-gray-400 mb-12">November and December 2026: the work that lets ZepraScript run Next.js sites and the YouTube app.</p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Language</h3>
                  <p className="text-gray-400 text-sm">Class private fields, methods and accessors (#x), static blocks, numeric separators (1_000), Unicode and <code>{'\\u'}</code>-escaped identifiers, and correct automatic semicolon insertion.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Strings</h3>
                  <p className="text-gray-400 text-sm">Full UTF-16 semantics for length, indexing, slicing and surrogate pairs, with an ASCII fast path.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Regular Expressions</h3>
                  <p className="text-gray-400 text-sm">Alternation, counted repeats, lookahead and lookbehind, Unicode text, <code>{'\\p{…}'}</code> classes, named groups, the d flag and the source/flags accessors. An invalid pattern or flag throws a SyntaxError.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Built-ins</h3>
                  <p className="text-gray-400 text-sm">Rewritten Date (ISO and RFC parsing) and JSON, Intl (NumberFormat with Indian digit grouping, DateTimeFormat, PluralRules and more), DataView, working Proxy traps, Reflect.construct with newTarget.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Very Large Scripts</h3>
                  <p className="text-gray-400 text-sm">32-bit jumps and wide constant indices remove the old 64 KB and 65,536-constant limits, so YouTube&apos;s 10.7 MB main module compiles and runs.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-2 text-white">Memory</h3>
                  <p className="text-gray-400 text-sm">Faster string building, freeing code compiled by eval and a fixed Object.create cut YouTube&apos;s memory from about 4 GB to 1.3 GB in November. The garbage collector marks and sweeps, with a young and an old generation, and marks the old one in small steps.</p>
                </div>
              </div>
            </section>

            <section id="architecture" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Architecture Outline</h2>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/30 rounded-2xl p-8 shadow-[0_0_80px_rgba(99,102,241,0.1)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono leading-relaxed bg-transparent p-0 m-0">
<span className="text-gray-600">┌─────────────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                        <span className="text-indigo-400 font-bold">ZepraBrowser</span>                             <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌─────────────┐</span>  <span className="text-gray-600">┌─────────────┐</span>  <span className="text-gray-600">┌─────────────┐</span>            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>   <span className="text-purple-400">Tab 1</span>     <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>   <span className="text-purple-400">Tab 2</span>     <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>   <span className="text-purple-400">Tab 3</span>     <span className="text-gray-600">│</span>            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  (Own VM)   <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  (Own VM)   <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  (Own VM)   <span className="text-gray-600">│</span>            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└─────────────────────────────────────────────────────────────────┘</span><br/>
                              <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌─────────────────────────────▼───────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                      <span className="text-emerald-400 font-bold">ZepraScript Core</span>                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  <span className="text-pink-400">Parser</span>  <span className="text-gray-600">│→│</span> <span className="text-pink-400">Bytecode</span> <span className="text-gray-600">│→│</span>    <span className="text-pink-400">VM</span>    <span className="text-gray-600">│→│</span>   <span className="text-pink-400">JIT</span>    <span className="text-gray-600">│</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  (AST)   <span className="text-gray-600">│</span> <span className="text-gray-600">│</span> Compiler <span className="text-gray-600">│</span> <span className="text-gray-600">│</span>(Execute) <span className="text-gray-600">│</span> <span className="text-gray-600">│</span> (Not on) <span className="text-gray-600">│</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                                 <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>  <span className="text-gray-600">┌──────────┐</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span> <span className="text-blue-400">Builtins</span> <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>    <span className="text-blue-400">GC</span>    <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>  <span className="text-blue-400">Debug</span>   <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>   <span className="text-blue-400">WASM</span>   <span className="text-gray-600">│</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>(Map, etc)<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>(Gen/Inc) <span className="text-gray-600">│</span>  <span className="text-gray-600">│</span>(DevTools)<span className="text-gray-600">│</span>  <span className="text-gray-600">│</span> (Not on) <span className="text-gray-600">│</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>  <span className="text-gray-600">└──────────┘</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└─────────────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>

            {/* Modules */}
            <section id="modules" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Module Structure</h2>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-indigo-500/10 rounded-2xl p-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-6 font-mono text-sm">
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-indigo-400" /> api/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-pink-400" /> browser/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-emerald-400" /> builtins/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-amber-400" /> bytecode/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-cyan-400" /> core/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-red-400" /> debugger/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-teal-400" /> frontend/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-orange-400" /> heap/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-indigo-400" /> interpreter/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-yellow-400" /> jit/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-purple-400" /> modules/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-fuchsia-400" /> optimization/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-lime-400" /> runtime/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-blue-400" /> wasm/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-rose-400" /> zir/</div>
                  <div className="flex items-center gap-3 text-gray-400"><Folder className="w-4 h-4 text-sky-400" /> zopt/</div>
                </div>
              </div>
            </section>

            <footer className="pt-12 border-t border-white/5 text-center">
              <div className="text-sm text-gray-500">ZepraScript • Zepra 0.1.0-beta • ZepraBrowser • © 2026 KetiveeAI</div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
