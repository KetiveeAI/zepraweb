import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function ApiSupportDoc() {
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
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">API Support</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">Supported standard and custom APIs</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "\n\n\n\n\n<h1>Zepra Browser - API Support</h1>\n<h2>✅ TIER 1: Core APIs (Fully Supported)</h2>\n<h3>DOM &amp; Runtime</h3>\n<ul>\n<li>Document Object Model (DOM)</li>\n<li>HTML DOM API  </li>\n<li>Window, Document, Element, Node</li>\n<li>Event / UI Events</li>\n<li>History API</li>\n<li>Navigator API ✅</li>\n<li>Selection API</li>\n</ul>\n<h3>Networking</h3>\n<ul>\n<li>Fetch API ✅</li>\n<li>XMLHttpRequest</li>\n<li>URL / URLSearchParams</li>\n<li>WebSocket API</li>\n<li>Server-Sent Events</li>\n</ul>\n<h3>Storage</h3>\n<ul>\n<li>localStorage / sessionStorage ✅</li>\n<li>IndexedDB (planned)</li>\n<li>Cache API (planned)</li>\n</ul>\n<h3>Security</h3>\n<ul>\n<li>Same-Origin Policy</li>\n<li>Permissions API (planned)</li>\n<li>Web Crypto API (planned)</li>\n<li>CSP (basic)</li>\n</ul>\n<hr />\n<h2>✅ TIER 2: Modern APIs (In Progress)</h2>\n<h3>Rendering</h3>\n<ul>\n<li>Canvas API (planned)</li>\n<li>SVG API</li>\n<li>Web Animations API</li>\n<li>Resize/Intersection/Mutation Observers</li>\n<li>requestAnimationFrame</li>\n</ul>\n<h3>Media</h3>\n<ul>\n<li>Web Audio API (planned - NXAudio backend)</li>\n<li>WebGL 2.0 (stub)</li>\n<li>WebCodecs (planned)</li>\n<li>Picture-in-Picture</li>\n</ul>\n<h3>Workers</h3>\n<ul>\n<li>Web Workers (planned)</li>\n<li>Service Workers (planned)</li>\n<li>Streams API</li>\n</ul>\n<hr />\n<h2>🟡 TIER 3: Controlled APIs (Permission-Gated)</h2>\n<ul>\n<li>Vibration API ✅ (requires user gesture)</li>\n<li>Gamepad API (planned)</li>\n<li>Fullscreen API</li>\n<li>Screen Orientation</li>\n<li>Notifications API (requires permission)</li>\n<li>Geolocation (coarse only) ✅</li>\n</ul>\n<hr />\n<h2>❌ TIER 4: Blocked by Design</h2>\n<p>See <a href=\"/docs/api-blocked-by-design\">API_BLOCKED_BY_DESIGN.md</a></p>\n\n        \n                " }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
