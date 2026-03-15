import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function ZepraWebViewDoc() {
  return (
    <div className="min-h-screen bg-bg-primary text-gray-300 antialiased selection:bg-purple-500/30 selection:text-purple-200">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-[url('/resources/web/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))] opacity-20"></div>
        <div className="absolute top-0 right-1/4 w-[50rem] h-[50rem] bg-purple-500/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-1/4 w-[40rem] h-[40rem] bg-pink-500/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#0a0a0f]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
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
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-purple-400 bg-purple-500/10 rounded-lg transition-all border-l-2 border-purple-500">
                  <Blocks className="w-4 h-4" /> API & Integrations
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">API & Integrations</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/api-support" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">API Support</Link>
                <Link href="/docs/api-blocked-by-design" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Blocked API Design</Link>
                <Link href="/docs/configuration-system" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Config System</Link>
                <Link href="/docs/zepra-web" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Zepra Web Integration</Link>
                <Link href="/docs/ai" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">AI Processing</Link>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen py-16 px-6 sm:px-12 lg:px-24 mx-auto flex flex-col items-center">
            <div className="w-full max-w-4xl">
              {/* Page Header */}
              <div className="flex items-center gap-6 mb-12 border-b border-white/10 w-full pb-8">
                  <div className="w-20 h-20 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/10">
                      <Blocks className="w-10 h-10 text-purple-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Zepra WebView</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">Embedding engine in custom views</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "\n\n\n\n\n<p>🔧 ZEPRA WEB VIEW — DEVTOOLS NAMING SYSTEM</p>\n<p>Internal name: Zepra Web View\nPublic-facing tool: Zepra DevView</p>\n<p>🧭 TOP-LEVEL PANELS (Primary Tabs)\n1️⃣ Structure</p>\n<p>(formerly Elements)</p>\n<p>Purpose: DOM, layout, accessibility, styles</p>\n<p>Includes:</p>\n<p>DOM Tree</p>\n<p>CSS Rules</p>\n<p>Computed Styles</p>\n<p>Layout Metrics</p>\n<p>Accessibility Tree</p>\n<p>Shadow DOM</p>\n<p>📌 Why “Structure”?\nBecause it shows how the page is built, not just “elements”.</p>\n<p>2️⃣ Scripts</p>\n<p>(formerly Sources)</p>\n<p>Purpose: JavaScript + execution control</p>\n<p>Includes:</p>\n<p>Script Explorer</p>\n<p>Breakpoints (line, event, symbolic)</p>\n<p>Call Stack</p>\n<p>Scope Viewer</p>\n<p>Blackboxing</p>\n<p>Source Maps</p>\n<p>WASM Viewer</p>\n<p>📌 Why “Scripts”?\nClear, language-agnostic, future-proof (JS, WASM, others).</p>\n<p>3️⃣ Console</p>\n<p>(kept — everyone knows this)</p>\n<p>Purpose: Live execution &amp; logging</p>\n<p>Includes:</p>\n<p>Runtime Console</p>\n<p>Command Line API</p>\n<p>Snippets</p>\n<p>Console Filters</p>\n<p>Errors &amp; Warnings</p>\n<p>Execution Context Selector</p>\n<p>📌 Keep it boring. Developers expect it.</p>\n<p>4️⃣ Network</p>\n<p>(kept — but enhanced)</p>\n<p>Purpose: Transport &amp; data flow</p>\n<p>Includes:</p>\n<p>Requests Timeline</p>\n<p>Headers</p>\n<p>Payload</p>\n<p>Cookies</p>\n<p>WebSocket Frames</p>\n<p>Streaming Media</p>\n<p>Cache / Service Worker routing</p>\n<p>📌 Network is sacred — don’t rename.</p>\n<p>5️⃣ Render</p>\n<p>(formerly Layers + Page Overlay)</p>\n<p>Purpose: Visual pipeline &amp; GPU</p>\n<p>Includes:</p>\n<p>Layer Tree</p>\n<p>Paint Records</p>\n<p>Compositing</p>\n<p>Overdraw</p>\n<p>FPS Meter</p>\n<p>GPU Memory</p>\n<p>Viewport Overlays</p>\n<p>📌 “Render” maps directly to NXRender.</p>\n<p>6️⃣ Timeline</p>\n<p>(formerly Timelines / Performance)</p>\n<p>Purpose: Performance profiling</p>\n<p>Includes:</p>\n<p>CPU Timeline</p>\n<p>Script Execution</p>\n<p>Layout / Paint</p>\n<p>Media Decode</p>\n<p>Memory Allocation</p>\n<p>GC Events</p>\n<p>Frame Budget</p>\n<p>📌 Engineers think in timelines, not “performance tabs”.</p>\n<p>7️⃣ Storage</p>\n<p>(formerly Application)</p>\n<p>Purpose: Origin-scoped data</p>\n<p>Includes:</p>\n<p>localStorage</p>\n<p>sessionStorage</p>\n<p>IndexedDB</p>\n<p>Cache Storage</p>\n<p>Cookies</p>\n<p>Permissions</p>\n<p>Storage Quotas</p>\n<p>📌 “Application” is vague. Storage is explicit.</p>\n<p>8️⃣ Media</p>\n<p>(split out — your advantage)</p>\n<p>Purpose: Audio / Video / Streaming</p>\n<p>Includes:</p>\n<p>Media Sessions</p>\n<p>Audio Graph (Web Audio)</p>\n<p>Video Decode</p>\n<p>WebCodecs</p>\n<p>Stream Latency</p>\n<p>DRM / EME state</p>\n<p>Cloud Gaming Metrics</p>\n<p>📌 WebKit hides this. You own it.</p>\n<p>9️⃣ Security</p>\n<p>(explicit, not hidden)</p>\n<p>Purpose: Trust &amp; isolation</p>\n<p>Includes:</p>\n<p>Origin Isolation</p>\n<p>CSP Violations</p>\n<p>Permissions State</p>\n<p>Secure Context</p>\n<p>Certificate Info</p>\n<p>Mixed Content</p>\n<p>Trusted Types</p>\n<p>📌 This makes Zepra feel enterprise-grade.</p>\n<p>🔟 Audit</p>\n<p>(kept, but expanded)</p>\n<p>Purpose: Automated checks</p>\n<p>Includes:</p>\n<p>Accessibility Audit</p>\n<p>Performance Audit</p>\n<p>Security Audit</p>\n<p>API Usage Audit</p>\n<p>Compatibility Check</p>\n<p>📌 Later: AI-assisted suggestions.</p>\n<p>⚙️ SECONDARY TOOLS (Side / Modal)\n🔹 Inspector Core</p>\n<p>(formerly Inspector Bootstrap Script)</p>\n<p>Internal engine glue. Not exposed by default.</p>\n<p>🔹 Overrides</p>\n<p>(formerly Local Overrides)</p>\n<p>Local file mapping</p>\n<p>Header overrides</p>\n<p>Request rewriting</p>\n<p>🔹 Device</p>\n<p>(formerly Device Settings)</p>\n<p>Viewport simulation</p>\n<p>Input simulation</p>\n<p>Network throttling</p>\n<p>Sensor emulation</p>\n<p>🔹 Search</p>\n<p>Global search across:</p>\n<p>DOM</p>\n<p>CSS</p>\n<p>Scripts</p>\n<p>Network</p>\n<p>⌨️ KEYBOARD SHORTCUTS (Zepra-style)</p>\n<p>Ctrl + Shift + Z → Open Zepra Web View</p>\n<p>Ctrl + P → Script search</p>\n<p>Ctrl + Shift + F → Global search</p>\n<p>Ctrl + Shift + C → Inspect element</p>\n<p>Ctrl + Shift + M → Device mode</p>\n<p>🧠 Naming philosophy (important)</p>\n<p>You avoided:</p>\n<p>WebKit legacy terms</p>\n<p>Chrome clones</p>\n<p>Confusing metaphors</p>\n<p>You chose:</p>\n<p>System-oriented names</p>\n<p>Engine-aligned terms</p>\n<p>Future-proof language</p>\n<p>This matters when:</p>\n<p>you add AI tools</p>\n<p>you add WASM debugging</p>\n<p>you add OS-level integration</p>\n\n        \n                " }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
