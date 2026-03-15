import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, Settings, FileText, CheckCircle, Clock, ShieldAlert } from 'lucide-react';

export default function AdminTaskDoc() {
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
                <Link href="/docs/admin-task" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <ShieldAlert className="w-4 h-4" /> Admin Tasks
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Guide</Link>
                <Link href="/docs/development-status" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Development Status</Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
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
                      <ShieldAlert className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">AdminTask</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">High-Level Administrator Tasks</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2">1️⃣ Asynchronous Networking Stack (Fetch + Resource Loader)</p>
                <p>Implement:</p>
                <ul>
                  <li>🔧 ResourceLoader</li>
                  <li>HTTP GET/POST</li>
                  <li>Redirect handling</li>
                  <li>Caching layer</li>
                </ul>
                <p>🔧 Fetch API</p>
<pre><code className="language-js">fetch("https://ketivee.com")
  .then(r =&gt; r.text())
  .then(console.log);</code></pre>
                <p>This unlocks:</p>
                <ul>
                  <li>Loading real pages</li>
                  <li>AI-powered rendering</li>
                  <li>Real-world JS apps</li>
                </ul>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">2️⃣ HTML Parser Tokenization + Scripts-in-order Execution</p>
                <p>Full HTML spec parser with:</p>
                <ul>
                  <li>Tokenizer</li>
                  <li>Tree-construction</li>
                  <li>Script blocking</li>
                  <li>Async/Deferred scripts</li>
                </ul>
                <p>This is the brain of browsing.</p>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">3️⃣ Reflow Tree Optimization (Layout Caching)</p>
                <p>Avoid recalculating layout on every DOM mutation. Implement:</p>
                <ul>
                  <li>Dirty bit flags</li>
                  <li>Layout invalidation zones</li>
                  <li>Incremental reflow</li>
                </ul>
                <p>This will make your engine 100x faster.</p>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">4️⃣ GPU Rendering Pipeline (OpenGL/Vulkan)</p>
                <p>Move painting from CPU canvas to GPU layers:</p>
                <ul>
                  <li>Composited layers</li>
                  <li>Raster threads</li>
                  <li>Hardware acceleration</li>
                </ul>
                <p>This is how Chrome hit 60fps.</p>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">5️⃣ Sandboxed JS Execution Realms</p>
                <p>Needed for security + multi-frame browsing.</p>
                <ul>
                  <li>Each tab → its own VM</li>
                  <li>Each iframe → child context</li>
                  <li>Message passing between contexts</li>
                </ul>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">6️⃣ CSSOM + Style Cascade Engine</p>
                <p>Complete style resolution:</p>
                <ul>
                  <li>Inheritance</li>
                  <li>Specificity</li>
                  <li>Cascade ordering</li>
                  <li>Computed styles</li>
                </ul>
                <p>This unlocks real CSS.</p>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">7️⃣ Layout Engines (Block, Inline, Flexbox)</p>
                <p>You’ve done block &amp; inline already? Great. Now implement flexbox — modern sites need it.</p>
                <p>Then:</p>
                <ul>
                  <li>Grid (optional)</li>
                  <li>Positioned elements (absolute/relative)</li>
                </ul>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">8️⃣ Garbage Collection Integration with DOM</p>
                <p>JS objects &lt;-&gt; DOM nodes memory linking.</p>
                <p>Avoid memory leaks. This is hard and fun.</p>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">9️⃣ Browser Storage APIs</p>
                <ul>
                  <li>LocalStorage</li>
                  <li>SessionStorage</li>
                  <li>Cookies</li>
                  <li>Basic IndexedDB (if you dare)</li>
                </ul>

                <p className="font-semibold text-lg border-l-4 border-emerald-500 pl-4 py-2 mt-8">🔥 Bonus: ZepraAI-Assisted Web Engine</p>
                <p>Since RipkaAI and Arth are your weapons:</p>
                <p>Build the world’s first AI-assisted browser engine:</p>
                <ul>
                  <li>AI auto-fixes broken HTML</li>
                  <li>AI predicts missing CSS</li>
                  <li>AI accelerates JS runtime</li>
                  <li>AI pre-renders DOM snapshots</li>
                  <li>AI-driven DevTools suggestions</li>
                </ul>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
