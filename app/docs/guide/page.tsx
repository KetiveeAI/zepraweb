import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Code, FileCode2, Shield, Settings, Server, ChevronRight, Github, BookOpen } from 'lucide-react';
import { CodeBlock } from '@/components/CodeBlock';

export default function GuideDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-emerald-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-blue-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={24} height={24} className="object-contain" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">ZepraBrowser</h1>
                <span className="text-xs text-gray-500">Documentation Hub</span>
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
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <BookOpen className="w-4 h-4" /> Developer Guide
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/devtools" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Tools</Link>
                <a href="/docs/security" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Security Model</a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen py-16 px-6 sm:px-12 lg:px-24 mx-auto flex flex-col items-center">
          <div className="w-full max-w-4xl">
            {/* Page Header with Icon */}
            <div className="flex items-center gap-6 mb-12 border-b border-white/10 w-full pb-8">
              <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/10">
                <svg className="w-10 h-10 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Guide</h1>
                <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Developer Handbook</p>
              </div>
            </div>

            <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

              <h1>ZepraBrowser Development Guide</h1>
              <div className="p-6 rounded-2xl border border-white/10 mb-10 text-sm bg-white/5 backdrop-blur-md">
                <p className="!mt-0"><strong>Project:</strong> ZepraBrowser - Independent Web Browser<br />
                  <strong>Engine:</strong> ZepraScript (JavaScript) + WebCore (HTML/CSS) + NXRender (Graphics)<br />
                  <strong>Trademark:</strong> ZepraScript is a trademark of KetiveeAI<br />
                  <strong>Last Updated:</strong> 2025-12-13</p>
              </div>

              <h2>Architecture Overview</h2>
              <div className="bg-[#12121a] rounded-xl overflow-hidden border border-white/10 shadow-xl mb-12">
                <pre className="!bg-transparent text-sm leading-relaxed text-emerald-100 p-6 overflow-x-auto"><code className="block whitespace-pre">
                  {`+----------------------------------------------------------+
|                    ZepraBrowser                          |
+----------------------------------------------------------+
|  UI Layer (NXRENDER)                                     |
|  - Tab Bar, Address Bar, DevTools                        |
|  - Native X11/Wayland + OpenGL rendering                 |
+----------------------------------------------------------+
|  Browser Core                                            |
|  - Tab Management, History, Bookmarks                    |
|  - Downloads, Settings, Extensions                       |
+----------------------------------------------------------+
|  WebCore Engine                                          |
|  - HTML Parser (Tokenizer + Tree Builder)                |
|  - CSS Engine (Parser + Selector Matching)               |
|  - Layout Engine (Box Model + Flow)                      |
|  - Paint/Composite (GPU accelerated)                     |
+----------------------------------------------------------+
|  ZepraScript Engine                                      |
|  - Lexer, Parser, AST                                    |
|  - Bytecode Compiler                                     |
|  - Multi-tier JIT (Baseline, DFG, FTL)                   |
|  - Garbage Collector                                     |
+----------------------------------------------------------+
|  Networking                                              |
|  - HTTP/HTTPS Client (curl/OpenSSL)                      |
|  - WebSocket, Fetch API                                  |
+----------------------------------------------------------+
|  Platform Layer                                          |
|  - X11/Wayland Window                                    |
|  - File System, Process Sandbox                          |
+----------------------------------------------------------+`}
                </code></pre>
              </div>

              <h2>Directory Structure</h2>
              <div className="bg-[#12121a] rounded-xl overflow-hidden border border-white/10 shadow-xl my-8">
                <pre className="!bg-transparent text-sm leading-relaxed text-blue-200 p-6 overflow-x-auto"><code>
                  {`zeprabrowser/
├── CMakeLists.txt                              # ROOT BUILD
├── Architecture.md                             # Architecture docs
├── README.md
│
├── source/                                     # === NEW ARCHITECTURE ===
│   │
│   ├── ThirdParty/                            # External dependencies
│   ├── aiEngine/                              # AI integration & LLM APIs
│   ├── bin/                                   # Built executables
│   ├── devtools/                              # Developer tools, debugger GUI
│   ├── extensions/                            # Extension system & sandbox
│   ├── integration/                           # Service integrations
│   ├── main.cpp                               # Application Entry
│   ├── media/                                 # Audio/Video processing
│   ├── networking/                            # Network stack, sockets
│   ├── nxbase/                                # NeolyxOS Base components
│   ├── nxcrypto/                              # Cryptography, TLS/SSL
│   ├── nxhttp/                                # HTTP/HTTP2 parser & client
│   ├── nxjson/                                # JSON parsing & generation
│   ├── nxrender-cpp/                          # Core rendering logic (C++)
│   ├── nxsvg_wrapper.cpp                      # SVG Rendering Support
│   ├── nxxml/                                 # XML/DOM parsing
│   ├── platform/                              # Cross-platform abstractions
│   ├── privacy/                               # Privacy & tracking protection
│   ├── sandbox/                               # IPC sandboxing model
│   ├── storage/                               # LocalStorage, IndexedDB, Cache
│   ├── webCore/                               # Core layout and rendering
│   ├── webGpu/                                # WebGL & WebGPU implementation
│   ├── webapp/                                # Progressive Web PWA
│   ├── zepraEngine/                           # Browser shell & core UI
│   └── zepraScript/                           # JavaScript Engine Core
│
├── config/                                    # Configuration files
├── docs/                                      # Documentation
├── tools/                                     # Dev tools
└── zepra.ketivee.com/                         # Branding assets`}
                </code></pre>
              </div>

              <h2>Key Components</h2>
              <div className="space-y-8 mt-6">
                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <h3 className="!mt-0 !mb-2 flex items-center gap-2 text-fuchsia-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path></svg> 1. ZepraScript Engine</h3>
                  <p className="text-xs font-mono text-zinc-500 mb-4 bg-black/50 inline-block px-2 py-1 rounded">Location: source/zepraScript/</p>
                  <p className="text-gray-300">The JavaScript engine implementing ECMAScript 2024. Features:</p>
                  <ul className="text-gray-400 mt-2">
                    <li>Multi-tier JIT compilation</li>
                    <li>Generational garbage collection</li>
                    <li>ES modules support & Web API bindings</li>
                  </ul>
                  <p className="font-medium text-white mb-2 mt-4">Key Files:</p>
                  <ul className="text-sm font-mono text-fuchsia-300 space-y-1">
                    <li>frontend/lexer.cpp - Tokenization</li>
                    <li>frontend/parser.cpp - AST generation</li>
                    <li>bytecode/bytecode_generator.cpp - Bytecode</li>
                    <li>runtime/vm.cpp - Virtual machine</li>
                    <li>jit/baseline_jit.cpp - First-tier JIT</li>
                  </ul>
                  <div className="mt-4">
                    <Link href="/docs/zeprascript" className="inline-flex items-center gap-2 px-4 py-2 bg-fuchsia-500/10 hover:bg-fuchsia-500/20 text-fuchsia-400 text-sm font-medium rounded-lg transition-colors border border-fuchsia-500/20">
                      Explore ZepraScript Architecture <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <h3 className="!mt-0 !mb-2 flex items-center gap-2 text-blue-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg> 2. WebCore Engine</h3>
                  <p className="text-xs font-mono text-zinc-500 mb-4 bg-black/50 inline-block px-2 py-1 rounded">Location: source/webCore/</p>
                  <p className="text-gray-300">High performance HTML/CSS parsing and layout engine.</p>
                  <p className="font-medium text-white mb-2 mt-4">Key Files:</p>
                  <ul className="text-sm font-mono text-blue-300 space-y-1">
                    <li>html/tokenizer.cpp - HTML5 tokenizer</li>
                    <li>src/html/tree_builder.cpp - DOM construction</li>
                    <li>src/css/parser.cpp - CSS parsing</li>
                    <li>src/css/selector.cpp - Selector matching</li>
                    <li>src/layout/box.cpp - Box model</li>
                    <li>src/paint/painter.cpp - Rendering</li>
                  </ul>
                  <div className="mt-4">
                    <Link href="/docs/webcore" className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 text-sm font-medium rounded-lg transition-colors border border-blue-500/20">
                      Explore WebCore Architecture <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <h3 className="!mt-0 !mb-2 flex items-center gap-2 text-pink-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2-2v10a2 2 0 002 2z"></path></svg> 3. NXRENDER Graphics</h3>
                  <p className="text-xs font-mono text-zinc-500 mb-4 bg-black/50 inline-block px-2 py-1 rounded">Location: source/nxrender-cpp/</p>
                  <p className="text-gray-300">C++ based rendering system with OpenGL support.</p>
                  <p className="font-medium text-white mb-2 mt-4">Key Components:</p>
                  <ul className="text-sm font-mono text-pink-300 space-y-1">
                    <li>nxgfx - GPU context, primitives, text</li>
                    <li>nxrender-core - Compositor, surfaces</li>
                    <li>nxrender-widgets - Button, TextField, etc.</li>
                    <li>nxrender-input - Mouse, keyboard, gestures</li>
                  </ul>
                  <div className="mt-4">
                    <Link href="/docs/nxrender" className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500/10 hover:bg-pink-500/20 text-pink-400 text-sm font-medium rounded-lg transition-colors border border-pink-500/20">
                      Explore NXRender Architecture <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition-colors">
                  <h3 className="!mt-0 !mb-2 flex items-center gap-2 text-amber-400"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg> 4. Networking</h3>
                  <p className="text-xs font-mono text-zinc-500 mb-4 bg-black/50 inline-block px-2 py-1 rounded">Location: source/networking/</p>
                  <p className="text-gray-300">HTTP client using libcurl and OpenSSL.</p>
                  <p className="font-medium text-white mb-2 mt-4">Key Files:</p>
                  <ul className="text-sm font-mono text-amber-300 space-y-1">
                    <li>http_client.cpp - Request/response handling</li>
                    <li>cookie_jar.cpp - Cookie management</li>
                    <li>tls.cpp - HTTPS support</li>
                  </ul>
                  <div className="mt-4">
                    <Link href="/docs/networking" className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 text-sm font-medium rounded-lg transition-colors border border-amber-500/20">
                      Explore Networking Stack <ChevronRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <h2>Building</h2>
              <h3>Prerequisites</h3>
              <CodeBlock language="bash" code={`# Ubuntu/Debian
sudo apt install build-essential cmake libcurl4-openssl-dev \\
    libssl-dev libx11-dev libgl1-mesa-dev libfreetype6-dev \\
    libharfbuzz-dev

# Build Browser
mkdir build && cd build
cmake .. -DUSE_NXRENDER=ON
make -j$(nproc)`} />
              <h3>Running</h3>
              <CodeBlock language="bash" code={`cd build/bin
LD_LIBRARY_PATH=../../source/nxrender/target/release ./zepra_nxrender`} />

              <hr />

              <h2>Development Workflow</h2>
              <h3>Adding a Web API</h3>
              <ol>
                <li>Define interface in <code>source/zepraScript/browser/</code></li>
                <li>Implement in <code>source/zepraScript/browser/</code></li>
                <li>Register in global object</li>
                <li>Add tests</li>
              </ol>
              <h3>Adding HTML Element Support</h3>
              <ol>
                <li>Add element handling in <code>source/webCore/src/html/tree_builder.cpp</code></li>
                <li>Implement DOM interface in <code>source/webCore/src/dom/</code></li>
                <li>Add layout behavior in <code>source/webCore/src/layout/</code></li>
                <li>Add rendering in <code>source/webCore/src/paint/</code></li>
              </ol>
              <h3>Adding CSS Property</h3>
              <ol>
                <li>Add property to enum in <code>source/webCore/include/webcore/css/properties.h</code></li>
                <li>Add parsing in <code>source/webCore/src/css/parser.cpp</code></li>
                <li>Add computation in <code>source/webCore/src/css/computed_style.cpp</code></li>
                <li>Use in layout/paint</li>
              </ol>

              <hr />

              <h2>References</h2>
              <h3>Specifications</h3>
              <ul>
                <li><a href="https://html.spec.whatwg.org/" target="_blank" rel="noreferrer">HTML Living Standard</a></li>
                <li><a href="https://www.w3.org/Style/CSS/" target="_blank" rel="noreferrer">CSS Specifications</a></li>
                <li><a href="https://tc39.es/ecma262/" target="_blank" rel="noreferrer">ECMAScript 2024</a></li>
                <li><a href="https://dom.spec.whatwg.org/" target="_blank" rel="noreferrer">DOM Living Standard</a></li>
                <li><a href="https://fetch.spec.whatwg.org/" target="_blank" rel="noreferrer">Fetch Standard</a></li>
              </ul>
              <h3>MDN Documentation</h3>
              <ul>
                <li><a href="https://developer.mozilla.org/en-US/docs/Web/API" target="_blank" rel="noreferrer">Web APIs</a></li>
                <li><a href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element" target="_blank" rel="noreferrer">HTML Elements</a></li>
                <li><a href="https://developer.mozilla.org/en-US/docs/Web/CSS/Reference" target="_blank" rel="noreferrer">CSS Reference</a></li>
                <li><a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference" target="_blank" rel="noreferrer">JavaScript Reference</a></li>
              </ul>

              <hr />

              <h2>Code Style</h2>
              <h3>C++ (ZepraScript, WebCore, NXRENDER)</h3>
              <ul>
                <li>C++17 standard</li>
                <li>PascalCase for classes</li>
                <li>camelCase for methods</li>
                <li>snake_case for variables</li>
                <li>Trailing underscore for members</li>
              </ul>

              <hr />

              <h2>Testing</h2>
              <CodeBlock language="bash" code={`# ZepraScript tests
cd source/zepraScript/build
ctest

# WebCore tests
cd source/webCore/build
ctest

# NXRENDER tests
cd build_nxrender
ctest`} />

              <hr />

              <h2>Trademark Notice</h2>
              <p><strong>ZepraScript</strong> is a registered trademark of <strong>KetiveeAI</strong>. All rights reserved.</p>

            </div>
          </div>
        </main>
      </div>

    </div>
  );
}
