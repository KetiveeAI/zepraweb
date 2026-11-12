import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, Settings, FileText, CheckCircle, Clock } from 'lucide-react';

export default function DevelopmentStatusDoc() {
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
                <Link href="/docs/development-status" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <CheckCircle className="w-4 h-4" /> Development Status
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Guide</Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/devtools" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Tools</Link>
                <Link href="/docs/security" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Security Model</Link>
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
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Development Status</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Project Progress & Roadmap</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <h1>Zepra Browser Development Status</h1>
                <p><em>Last updated: November 12, 2026</em></p>

                <h2>🎯 Where Zepra Stands</h2>
                <p>Zepra is a web browser written from scratch in C++: its own HTML and CSS engine (webCore), its own JavaScript engine (ZepraScript), its own renderer (NXRender) and its own networking stack (NXNet). We measure progress against real sites, comparing every page with Chrome. Two sites are the current targets:</p>
                <ul>
                  <li><strong>ketivee.com</strong> (Next.js, Tailwind CSS 4, GSAP animations): renders like Chrome. The navigation, hero and animated sections line up with Chrome to within a pixel, and its JavaScript runs with no errors.</li>
                  <li><strong>YouTube</strong> (a 10.7 MB script, Polymer web components): the app boots and draws the signed-out home page, including the masthead, sidebar guide and content area. Video playback is not supported yet.</li>
                </ul>

                <h2>✅ Recently Landed (November 2026)</h2>

                <h3>CSS and Layout</h3>
                <ul>
                  <li>Selector specificity follows the spec: the strongest selector in a list wins, and unknown selectors match nothing.</li>
                  <li>Cascade layers (<code>@layer</code>), <code>calc()</code>/<code>min()</code>/<code>max()</code>/<code>clamp()</code>, logical properties and <code>color-mix()</code>.</li>
                  <li><code>line-height</code> drives line boxes; inline spacing follows the source&apos;s white space.</li>
                  <li>Flexbox fixes: minimum heights of column items, items that don&apos;t shrink, sizing of images in flex containers.</li>
                  <li>CSS transforms are painted and hit-tested; CSS animations and transitions play over time; <code>backdrop-filter: blur()</code>.</li>
                  <li>Opacity and transform changes repaint without restyling the page.</li>
                </ul>

                <h3>DOM and Web Components</h3>
                <ul>
                  <li>Custom elements with lifecycle callbacks and upgrades.</li>
                  <li>Shadow DOM with slots, scoped styles and <code>:host</code>.</li>
                  <li>Real <code>&lt;template&gt;</code> contents and the SVG element interfaces.</li>
                  <li>Scripts inserted by other scripts run, with <code>load</code>/<code>error</code> events and <code>document.currentScript</code>.</li>
                  <li><code>fetch</code> with <code>Request</code>/<code>Response</code>, <code>ReadableStream</code>, <code>URL</code>, <code>MessageChannel</code>, and IntersectionObserver/ResizeObserver callbacks that fire.</li>
                </ul>

                <h3>ZepraScript (JavaScript Engine)</h3>
                <ul>
                  <li>Class private fields and methods (<code>#x</code>), static blocks, numeric separators, Unicode identifiers.</li>
                  <li>Strings follow JavaScript&apos;s UTF-16 rules, with a fast path for ASCII text.</li>
                  <li>Regular expression engine fixes: alternation, repeat counts, lookahead and lookbehind, Unicode, named groups.</li>
                  <li>Rewritten <code>Date</code> and <code>JSON</code>; <code>Intl</code> installed; working <code>Proxy</code> traps.</li>
                  <li>No more size limits on very large functions (needed for YouTube&apos;s main module).</li>
                  <li>Memory on YouTube dropped from 4.1 GB to about 1.3 GB.</li>
                </ul>

                <h3>Loading and Performance</h3>
                <ul>
                  <li>Pages load without freezing the window: resources download in parallel, and scripts run in small slices between frames.</li>
                  <li>First paint as soon as the CSS arrives: about 2 s on ketivee.com and about 2.5 s on YouTube (previously 10 to 34 s).</li>
                  <li>Stylesheets added after load are applied; web fonts load in the background.</li>
                </ul>

                <h2>🚧 In Review</h2>
                <ul>
                  <li>Incremental HTML parsing, so scripts see only the page above them, plus <code>document.write</code>.</li>
                  <li><code>media</code> attributes on stylesheets.</li>
                  <li>Targeted restyles that recompute only the elements a change can affect.</li>
                  <li><code>getComputedStyle</code> returning resolved values (pixel lengths, used sizes), as other browsers do.</li>
                </ul>

                <h2>📋 Next Steps</h2>
                <ol>
                  <li><strong>YouTube styling and video:</strong> close the remaining layout differences, then media playback.</li>
                  <li><strong>JavaScript engine:</strong> a new garbage collector (in progress), BigInt, dynamic <code>import()</code>, and compiling large scripts off the main thread.</li>
                  <li><strong>Text and fonts:</strong> <code>@font-face</code> <code>local()</code> and <code>size-adjust</code>, the <code>font</code> shorthand, and closer line heights.</li>
                  <li><strong>More sites:</strong> extend the Chrome comparison to more real-world pages.</li>
                </ol>

                <h2>🛠️ Building</h2>
                <p>Zepra builds with CMake and Ninja and a C++17 compiler. On Linux:</p>
<pre><code className="language-bash">git clone --recursive https://github.com/KetiveeAI/zepra
cd zepra
cmake -S . -B build-linux -G Ninja -DCMAKE_BUILD_TYPE=Release -DUSE_NXRENDER=ON
ninja -C build-linux
./build-linux/bin/zepra_browser https://www.ketivee.com
</code></pre>

                <h2>🧪 Testing</h2>
                <p>Every change is checked against 28 test suites with over 1,300 tests: layout, computed styles, DOM bindings, CSS imports and media queries, the page loader, networking, crypto, rendering, and ZepraScript&apos;s own 520+ unit tests. Run them all after building:</p>
<pre><code className="language-bash">{`for t in build-linux/bin/*_tests build-linux/bin/zeprascript-unit-tests; do "$t"; done
`}</code></pre>
                <p>Rendering changes are also compared screenshot by screenshot against Chrome on the target sites.</p>

                <h2>🤝 Contributing</h2>
                <p>The codebase is open on GitHub. The best way to help is to find a page Zepra renders differently from Chrome, reduce it to a small test page, and open an issue or a pull request with the fix.</p>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
