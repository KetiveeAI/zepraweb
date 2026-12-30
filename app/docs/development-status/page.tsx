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
                <p><em>Last updated: December 30, 2026</em></p>

                <h2>🎯 Where Zepra Stands</h2>
                <p>Zepra is a web browser written from scratch in C++: its own HTML and CSS engine (webCore), its own JavaScript engine (ZepraScript), its own renderer (NXRender) and its own networking stack (NXNet).</p>
                <p>The first version, <strong>Zepra Browser 0.1.0-beta</strong>, is due on 1 January 2027 at 00:00 IST. It is for Linux on x86-64 only (Ubuntu 24.04, Debian 13 or newer), as a <code>.deb</code> package and an AppImage. Windows and macOS packages come later.</p>
                <p>What we measured in December 2026:</p>
                <ul>
                  <li><strong>Real sites:</strong> on 30 December, 25 pages (24 popular sites and our own new tab page) were loaded three times each. None of the 75 loads crashed, and 19 of the 25 opened and could be read.</li>
                  <li><strong>JavaScript standard:</strong> 41,309 of 46,832 test262 tests pass (88.2%), with no crashes or timeouts.</li>
                  <li><strong>Rendering next to Chrome:</strong> 109 of 120 comparison cases match.</li>
                  <li><strong>Our own tests:</strong> all 1,613 tests that ran pass. Two more need the live network and are turned off.</li>
                  <li><strong>Memory:</strong> on 30 December a new tab used 160 MB. Ten open sites used 945 and 1,000 MB in two runs with background tabs unloaded, and 2.2 GB with all of them loaded. That is more than we want: our goal for ten sites is 550 MB.</li>
                </ul>

                <h2>✅ Landed Since 12 November 2026</h2>

                <h3>CSS and Layout</h3>
                <ul>
                  <li>CSS Grid track sizing and placement, named lines and implicit tracks.</li>
                  <li>Lines, floats, margin collapsing, justified text, ellipses and line clamping. Table captions are placed as CSS says.</li>
                  <li>Text in many scripts through HarfBuzz shaping and fallback fonts, right-to-left lines, and variable fonts.</li>
                  <li>3D transforms with depth, <code>clip-path</code>, masks, filters and blend modes.</li>
                  <li>Container queries, responsive images, and <code>media</code> attributes on stylesheets.</li>
                  <li>Style changes restyle only the elements they can affect.</li>
                </ul>

                <h3>Pages and Web APIs</h3>
                <ul>
                  <li>HTML is parsed a piece at a time, so scripts see only the page above them. <code>document.write</code> works.</li>
                  <li>Iframes load, paint and run their own scripts, with <code>sandbox</code> and cross-origin checks.</li>
                  <li>WebSocket, EventSource, IndexedDB, <code>crypto.subtle</code>, BroadcastChannel, Web Locks, CompressionStream and dedicated workers.</li>
                  <li>WebGL 1 and 2. Pages built with three.js, Babylon.js and PixiJS were compared with Chrome.</li>
                </ul>

                <h3>ZepraScript (JavaScript Engine)</h3>
                <ul>
                  <li>ES modules, <code>import()</code>, top-level <code>await</code>, BigInt, async generators and <code>for await</code>.</li>
                  <li>Typed arrays, a new regular expression engine, and <code>Intl</code> with Indian digit grouping.</li>
                  <li>A new garbage collector with young and old generations. Large collections mark in small steps.</li>
                  <li>Functions are compiled on their first call, and code that is no longer used is dropped.</li>
                </ul>

                <h3>Audio and Video</h3>
                <ul>
                  <li><code>&lt;video&gt;</code> and <code>&lt;audio&gt;</code> play, with Zepra&apos;s own controls. Media Source streaming works.</li>
                  <li>PCM, FLAC, MP3 and Vorbis need nothing extra. H.264, HEVC, AAC, AV1, VP8, VP9 and Opus need FFmpeg on the computer.</li>
                  <li>Picture-in-picture in its own window, also when the page asks for it.</li>
                </ul>

                <h3>Browser Features</h3>
                <ul>
                  <li>Bookmarks, history, downloads, session restore, crash recovery, find in page, page zoom and full screen.</li>
                  <li>Tabs that are idle for 10 minutes are unloaded to free memory. Tabs with text you typed are kept.</li>
                  <li>Ketivee sign-in, plus Local and Guest accounts with separate folders. Guest is not private browsing: its data stays until you erase it.</li>
                  <li>Zepra packs: themes, block rules and site styles. Packs run no code.</li>
                  <li>Developer tools: breakpoints, stepping, call stack and variables in Sources, plus Network, Media and Storage panels.</li>
                </ul>

                <h3>Safety and Loading</h3>
                <ul>
                  <li>CORS, HSTS and mixed-content rules, and the cookie rules <code>SameSite</code>, <code>HttpOnly</code> and <code>Secure</code>.</li>
                  <li>Cookies with an expiry date are saved, so a sign-in can last after you close Zepra. The cookie file is not encrypted; only your Linux user can read it.</li>
                  <li>An HTTP cache in memory and on disk.</li>
                  <li>On seven heavy sites the longest freeze while loading is now about 0.6 to 1.5 seconds. Flipkart still freezes for almost 3 seconds.</li>
                </ul>

                <h2>🚧 Known Limits</h2>
                <ul>
                  <li><strong>No process isolation:</strong> pages are not isolated from each other in separate processes yet, and there is no sandbox around them. Nobody outside the project has audited Zepra. Keep another browser for banking, health and work accounts.</li>
                  <li><strong>Sites that refuse Zepra:</strong> Google Search, Stack Overflow and DuckDuckGo show bot checks. Amazon.in sometimes does. IRCTC did not respond.</li>
                  <li><strong>YouTube:</strong> videos stopped after about a minute when we tested on 22 December.</li>
                  <li><strong>Sign-in:</strong> signing in to Google and Microsoft accounts has not been tested.</li>
                  <li><strong>No JIT:</strong> the source has JIT code, but nothing turns it on. Scripts run in the bytecode interpreter.</li>
                  <li><strong>Missing for pages:</strong> WebAssembly, WebGPU, service workers, Web Audio, WebRTC, camera and microphone. Requests for notifications and location are always refused.</li>
                  <li><strong>Network:</strong> HTTP/1.1 only, no HTTP/2 or HTTP/3. Content Security Policy is applied only in part.</li>
                  <li><strong>CSS:</strong> no subgrid, masonry or SVG filter references.</li>
                  <li><strong>Browser:</strong> no Chrome extensions, sync, private windows, saved website passwords or protected (DRM) video.</li>
                </ul>

                <h2>📋 Next Steps After 0.1.0</h2>
                <p>This is the plan, not a promise. It has no dates yet.</p>
                <ol>
                  <li><strong>0.2.0-beta, use web apps:</strong> more of the missing web APIs, pages in a sandboxed process, signed updates, a Windows package, and checks on 100 sites.</li>
                  <li><strong>0.3.0-beta, use it every day:</strong> a password manager and import, screen reader support, service workers, and a macOS package.</li>
                  <li><strong>1.0, stable:</strong> four weeks of beta use with no open crash or security bug, checks on 200 sites, and a security review by people outside the project.</li>
                </ol>

                <h2>🛠️ Building</h2>
                <p>Zepra builds with CMake, Ninja and a C++20 compiler. Install the packages listed in <Link href="/docs/requirements">Requirements</Link> first. On Linux:</p>
<pre><code className="language-bash">{`git clone --recursive https://github.com/ketiveezepra/Zepra.git
cd Zepra
./build.sh release
./build_ninja/bin/zepra_browser https://en.wikipedia.org
`}</code></pre>
                <p><code>./build.sh</code> without <code>release</code> makes a Debug build. <code>./build.sh --help</code> lists every option.</p>

                <h2>🧪 Testing</h2>
                <p>Build and run the whole test suite, or run it again on a finished build:</p>
<pre><code className="language-bash">{`./build.sh --test
ctest --test-dir build_ninja --output-on-failure
`}</code></pre>
                <p>Three more tools measure the engine and the browser. They need a finished build. The last two also need Xvfb and Python with Pillow, and <code>compare.py</code> needs Chrome or Chromium:</p>
<pre><code className="language-bash">{`source/zepraScript/tools/test262/run.sh   # the JavaScript standard's own tests
tools/render-compat/compare.py            # layout and paint next to Chrome
tools/beta-sweep/run.sh --runs 1          # the 25 beta sites
`}</code></pre>
                <p>See <Link href="/docs/test">Testing Infrastructure</Link> for what each part covers.</p>

                <h2>🤝 Contributing</h2>
                <p>The code is on <a href="https://github.com/ketiveezepra/Zepra">GitHub</a>. The best way to help is to find a page Zepra renders differently from Chrome, reduce it to a small test page, and open an issue or a pull request with the fix.</p>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
