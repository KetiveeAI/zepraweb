import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Layers, Cpu, Code2, Paintbrush, Network } from 'lucide-react';

export default function NXRenderDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-rose-500/30 selection:text-rose-200 font-sans">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(244,63,94,0.15),transparent)]"></div>
        <div className="absolute top-1/4 left-1/4 w-[50rem] h-[50rem] bg-rose-500/5 rounded-full blur-[200px] animate-[pulse_6s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 right-1/4 w-[40rem] h-[40rem] bg-purple-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-purple-500 flex items-center justify-center shadow-[0_0_30px_rgba(244,63,94,0.2)]">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">NXRender</h1>
                <span className="text-xs text-gray-500">Zepra 0.1.0-beta</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Quick Navigation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Home className="w-4 h-4" /> Hub Home
                </Link>
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Code2 className="w-4 h-4" /> Developer Guide
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/nxrender" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-rose-500 bg-gradient-to-r from-rose-500/20 to-transparent">
                  <Cpu className="w-4 h-4" /> Architecture API
                </Link>
                <Link href="/docs/zeprascript" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <Network className="w-4 h-4" /> ZepraScript
                </Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen">
          <div className="max-w-4xl mx-auto px-6 sm:px-12 py-20">
            {/* Page Header */}
            <div className="mb-12 border-b border-white/10 pb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">Architecture & API</h1>
              <div className="flex items-center gap-3 mt-4">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-xs font-medium text-emerald-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Part of Zepra 0.1.0-beta
                </span>
                <span className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-medium text-blue-400">C++20</span>
              </div>
              <p className="text-rose-400 mt-4 font-mono text-sm tracking-wide">Deep dive into NXRender internals and subsystems</p>
              <p className="text-gray-400 mt-4 text-sm">NXRender is the drawing library of Zepra Browser. The beta runs on Linux and draws with OpenGL. There is no Vulkan backend.</p>
            </div>

            {/* Architecture ASCII Block */}
            <div className="prose prose-invert prose-rose min-w-full max-w-none">
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/20 rounded-2xl p-6 shadow-[0_0_80px_rgba(244,63,94,0.1)] overflow-x-auto mb-12">
<pre className="text-xs md:text-sm font-mono leading-relaxed bg-transparent p-0 m-0">
<span className="text-gray-500">┌─────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-500">│                      ZEPRA BROWSER                      │</span><br/>
<span className="text-gray-500">│  Window | Tabs | Toolbar | Menus | Web pages            │</span><br/>
<span className="text-gray-500">└──────────────────────┬──────────────────────────────────┘</span><br/>
<span className="text-gray-500">                       │</span><br/>
<span className="text-gray-500">                       ▼</span><br/>
<span className="text-rose-400 font-bold">┌─────────────────────────────────────────────────────────┐</span><br/>
<span className="text-rose-400 font-bold">│                  NXRender API (Public)                  │</span><br/>
<span className="text-rose-400 font-bold">│  - Window creation                                      │</span><br/>
<span className="text-rose-400 font-bold">│  - Widget library                                       │</span><br/>
<span className="text-rose-400 font-bold">│  - Event handling                                       │</span><br/>
<span className="text-rose-400 font-bold">│  - Widget layout                                        │</span><br/>
<span className="text-rose-400 font-bold">└──────────────────────┬──────────────────────────────────┘</span><br/>
<span className="text-gray-500">                       │</span><br/>
<span className="text-gray-500">       ┌───────────────┴───────────────┐</span><br/>
<span className="text-gray-500">       │                               │</span><br/>
<span className="text-gray-500">       ▼                               ▼</span><br/>
<span className="text-indigo-300">┌──────────────────┐          ┌──────────────────┐</span><br/>
<span className="text-indigo-300">│   COMPOSITOR     │          │   UI TOOLKIT     │</span><br/>
<span className="text-indigo-300">│  - Surface mgmt  │          │  - Widgets       │</span><br/>
<span className="text-indigo-300">│  - Layer blend   │          │  - Layout        │</span><br/>
<span className="text-indigo-300">│  - Animations    │          │  - Theming       │</span><br/>
<span className="text-indigo-300">│  - Effects       │          │  - Animations    │</span><br/>
<span className="text-indigo-300">└────────┬─────────┘          └────────┬─────────┘</span><br/>
<span className="text-gray-500">         │                             │</span><br/>
<span className="text-gray-500">         └─────────────┬───────────────┘</span><br/>
<span className="text-gray-500">                       │</span><br/>
<span className="text-gray-500">                       ▼</span><br/>
<span className="text-emerald-400">┌─────────────────────────────────────────────────────────┐</span><br/>
<span className="text-emerald-400">│               GRAPHICS BACKEND (NXGFX)                  │</span><br/>
<span className="text-emerald-400">│  - GPU acceleration (OpenGL)                            │</span><br/>
<span className="text-emerald-400">│  - Text rendering (FreeType, HarfBuzz)                  │</span><br/>
<span className="text-emerald-400">│  - Image decoding (PNG, JPEG, GIF, WebP)                │</span><br/>
<span className="text-emerald-400">│  - Primitive drawing (rect, circle, line, path)         │</span><br/>
<span className="text-emerald-400">└──────────────────────┬──────────────────────────────────┘</span><br/>
<span className="text-gray-500">                       │</span><br/>
<span className="text-gray-500">                       ▼</span><br/>
<span className="text-gray-400">┌─────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-400">│                  SYSTEM (LINUX)                         │</span><br/>
<span className="text-gray-400">│  - X11 windows with GLX                                 │</span><br/>
<span className="text-gray-400">│  - OpenGL driver                                        │</span><br/>
<span className="text-gray-400">│  - Mouse and keyboard events                            │</span><br/>
<span className="text-gray-400">└─────────────────────────────────────────────────────────┘</span>
</pre>
              </div>

              {/* Source Tree */}
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-6 shadow-xl overflow-x-auto">
<pre className="text-xs md:text-sm font-mono leading-relaxed bg-transparent p-0 m-0 text-rose-100">
<span className="text-white font-bold">source/nxrender-cpp/</span><br/>
├── CMakeLists.txt<br/>
├── <span className="text-indigo-300">core/</span>                   <span className="text-gray-500"># Core engine</span><br/>
│   ├── compositor.h        <span className="text-gray-500"># Main compositor</span><br/>
│   ├── surface.h           <span className="text-gray-500"># Drawing surfaces</span><br/>
│   └── layer_tree_host.h   <span className="text-gray-500"># Layer management</span><br/>
├── <span className="text-emerald-400">nxgfx/</span>                  <span className="text-gray-500"># Graphics backend</span><br/>
│   ├── context.h           <span className="text-gray-500"># OpenGL drawing context</span><br/>
│   ├── primitives.h        <span className="text-gray-500"># Draw primitives</span><br/>
│   ├── color.h             <span className="text-gray-500"># Color structures</span><br/>
│   ├── text/               <span className="text-gray-500"># Text shaping and glyphs</span><br/>
│   ├── canvas2d/           <span className="text-gray-500"># 2D canvas</span><br/>
│   └── webgl/              <span className="text-gray-500"># WebGL 1 and 2</span><br/>
├── <span className="text-purple-400">widgets/</span>                <span className="text-gray-500"># Widget library</span><br/>
│   ├── widget.h            <span className="text-gray-500"># Base widget class</span><br/>
│   ├── button.h            <span className="text-gray-500"># Buttons</span><br/>
│   └── textfield.h         <span className="text-gray-500"># Text inputs</span><br/>
├── <span className="text-amber-400">layout/</span>                 <span className="text-gray-500"># Widget layout</span><br/>
│   ├── layout.h            <span className="text-gray-500"># Layout traits</span><br/>
│   ├── flexbox.h           <span className="text-gray-500"># Flex logic</span><br/>
│   └── constraints.h       <span className="text-gray-500"># Constraints logic</span><br/>
├── <span className="text-pink-400">theme/</span>                  <span className="text-gray-500"># Theming system</span><br/>
│   └── theme.h             <span className="text-gray-500"># Global theme defs</span><br/>
├── <span className="text-cyan-400">input/</span>                  <span className="text-gray-500"># Input handling</span><br/>
│   ├── events.h            <span className="text-gray-500"># Event payload</span><br/>
│   └── mouse.h             <span className="text-gray-500"># Mouse events</span><br/>
├── <span className="text-lime-400">animation/</span>              <span className="text-gray-500"># Animations</span><br/>
│   └── animator.h          <span className="text-gray-500"># Engine timing</span><br/>
├── <span className="text-blue-400">platform/</span>               <span className="text-gray-500"># Native platform hooks</span><br/>
├── <span className="text-teal-400">web/</span>                    <span className="text-gray-500"># Web page support</span><br/>
├── <span className="text-rose-400">accessibility/</span>          <span className="text-gray-500"># Accessibility tree</span><br/>
├── <span className="text-orange-400">media/</span>                  <span className="text-gray-500"># Media elements</span><br/>
├── <span className="text-indigo-300">nxpdf/</span>                  <span className="text-gray-500"># PDF library</span><br/>
├── nxrender_cpp.h          <span className="text-gray-500"># Main C++ include</span><br/>
└── nxrender_c_bridge.h     <span className="text-gray-500"># C interface bridge (not built)</span>
</pre>
              </div>

              {/* Project Status Section */}
              <div className="mt-16 mb-12">
                <h2 className="text-2xl font-bold text-white mb-6 border-b border-white/10 pb-4">Project Status</h2>
                <div className="space-y-6">
                  <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                        <Cpu className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-bold text-white">Written in C++</h3>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      NXRender is a C++20 library in `source/nxrender-cpp`. The browser links it directly: it draws the browser's own window and the web pages in it. Page layout is done by webCore, not by NXRender.
                    </p>
                  </div>

                  <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/20 rounded-2xl p-6 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                        <Layers className="w-4 h-4" />
                      </div>
                      <h3 className="text-xl font-bold text-white">In the Beta</h3>
                    </div>
                    <ul className="space-y-3 text-sm text-gray-400">
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-500">✓</span> OpenGL graphics backend (`nxgfx`)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-500">✓</span> Images: PNG, JPEG, GIF and WebP
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-500">✓</span> Effects: gradients, shadows and blurs
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-emerald-500">✓</span> Primitive drawing and text shaping (HarfBuzz)
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-yellow-500">⟳</span> Native Wayland windows: a stub today, so Zepra uses X11
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

            </div>

            <footer className="pt-12 border-t border-white/5 text-center mt-12 pb-8">
              <div className="text-sm text-gray-500">NXRender Framework • ZepraBrowser • © 2026 KetiveeAI</div>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
