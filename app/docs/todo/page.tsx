import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, BookOpen, Layers, Settings, FileText, CheckCircle, Clock, CheckSquare } from 'lucide-react';

export default function TodoDoc() {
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
                <Link href="/docs/todo" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500">
                  <CheckSquare className="w-4 h-4" /> Global TODOs
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Guide</Link>
                <Link href="/docs/development-status" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Development Status</Link>
                <Link href="/docs/admin-task" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Admin Tasks</Link>
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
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
                      <CheckSquare className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Todo</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">ZepraBrowser Global Checklists</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                <h1>ZepraBrowser Development TODO</h1>
                <p><em>Last updated: December 30, 2026</em></p>
                <p>A ticked item is in the source today and used by the browser. That does not mean it is complete. An item without a tick is missing, only partly there, or not confirmed. <Link href="/docs/development-status">Development Status</Link> has the measured results and the known limits.</p>
                <h2>Priority 1: Core Web Engine</h2>
                <h3>Networking Layer</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> HTTP/1.1 client (NXNet)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> HTTPS/TLS support with OpenSSL</li>
                  <li><input type="checkbox" disabled className="mr-2" /> HTTP/2 support</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> DNS resolution and caching</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Cookie management (storage, expiry, secure flags)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> CORS implementation</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Redirect handling (301, 302, 307, 308)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Response streaming (EventSource has it; a fetch reply is handed over only when it is complete)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> WebSocket client</li>
                </ul>
                <h3>HTML Parser</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tokenizer (HTML5)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tree builder (DOM construction)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Error recovery and quirks mode</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Entity decoding</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Script/style element handling</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Template element support</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Custom elements</li>
                </ul>
                <h3>CSS Engine</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> CSS tokenizer and parser</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Selector matching (specificity)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Cascade and inheritance</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Box model calculation</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Flexbox layout</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Grid layout (no subgrid or masonry)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Positioned elements (absolute, relative, fixed, sticky)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Float and clear</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Media queries</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> CSS variables (custom properties)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Animations and transitions</li>
                </ul>
                <h3>DOM Implementation</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Node, Element, Document interfaces</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Event system (capture, bubble, prevent)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> MutationObserver</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> querySelector/querySelectorAll</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> classList, dataset</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> innerHTML, textContent</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> createElement, appendChild, removeChild</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Attribute manipulation</li>
                </ul>
                <hr />
                <h2>Priority 2: ZepraScript Integration</h2>
                <h3>JavaScript Engine (ZepraScript)</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> ES2024 compliance (88.2% of test262 passes)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> JIT compilation tiers (code exists, but nothing turns it on)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Garbage collection</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> async/await, Promises</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Modules (import/export)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Classes and inheritance</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Proxies and Reflect</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> WeakMap, WeakSet</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> BigInt, Symbol</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> RegExp (lookbehind, named groups, Unicode properties)</li>
                </ul>
                <h3>Web APIs (via ZepraScript)</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Console API</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Fetch API</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> DOM manipulation APIs</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> setTimeout, setInterval, requestAnimationFrame</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> LocalStorage, SessionStorage</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> IndexedDB (pages, not workers)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Web Workers (dedicated workers)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Service Workers</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> History API</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Geolocation API (every request is refused)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Notifications API (every request is refused)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Clipboard API</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Canvas 2D API</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> WebGL API (1 and 2)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> WebAudio API</li>
                  <li><input type="checkbox" disabled className="mr-2" /> MediaDevices API (camera and microphone)</li>
                </ul>
                <hr />
                <h2>Priority 3: Rendering Engine</h2>
                <h3>NXRENDER Graphics</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Real OpenGL context (not stub)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Texture atlas for images</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Font rendering (FreeType + HarfBuzz)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Text layout (line breaking, bidi)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Image decoding (PNG, JPEG, WebP, GIF, SVG)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> GPU-accelerated compositing</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Damage tracking</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> VSync and frame pacing</li>
                </ul>
                <h3>Layout Engine</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Block formatting context</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Inline formatting context</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Table layout</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Multi-column layout</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Flow layout</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Reflow optimization</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Layer tree</li>
                </ul>
                <h3>Paint and Composite</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Paint order (z-index, stacking context)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Opacity and blending</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Filters (blur, drop-shadow; no SVG filter references)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Transforms (2D and 3D)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Clipping and masking</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Border rendering (solid, dashed, radius)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Box shadows</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Gradients (linear, radial, conic)</li>
                </ul>
                <hr />
                <h2>Priority 4: Browser Features</h2>
                <h3>Tab Management</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tab creation/destruction</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tab switching</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tab reordering (drag)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Tab groups</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Tab unloading after 10 idle minutes (memory)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Private/incognito tabs</li>
                </ul>
                <h3>Navigation</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> URL parsing (RFC 3986)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Back/forward history</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Address bar with autocomplete</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Search engine integration</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Bookmarks</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Download manager</li>
                </ul>
                <h3>DevTools</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Elements panel (DOM inspector)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Console panel</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Network panel</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Sources panel (debugger with breakpoints)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Performance panel</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Application panel (storage)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> WebDriver protocol (Selenium)</li>
                </ul>
                <h3>Settings</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Privacy settings</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Security settings</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Appearance (themes)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Default search engine</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Language preferences</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Permissions manager (there is no permission prompt yet)</li>
                </ul>
                <hr />
                <h2>Priority 5: Security</h2>
                <h3>Content Security</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Same-origin policy</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Content Security Policy (CSP; applied to frames, not to fetch or WebSocket)</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> X-Frame-Options</li>
                  <li><input type="checkbox" disabled className="mr-2" /> XSS protection</li>
                  <li><input type="checkbox" disabled className="mr-2" /> HTTPS-only mode</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Certificate verification</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Safe browsing</li>
                </ul>
                <h3>Process Isolation</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Sandbox per tab</li>
                  <li><input type="checkbox" disabled className="mr-2" /> IPC between processes</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Memory protection</li>
                  <li><input type="checkbox" disabled className="mr-2" /> File system sandboxing</li>
                </ul>
                <h3>Authentication</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Password manager (an encrypted vault exists, but nothing saves or fills website passwords yet)</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Autofill</li>
                  <li><input type="checkbox" disabled className="mr-2" /> WebAuthn / FIDO2</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Two-factor authentication</li>
                </ul>
                <hr />
                <h2>Priority 6: Platform Integration</h2>
                <h3>System Integration</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Default browser registration</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> File associations</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Protocol handlers</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Notifications</li>
                  <li><input type="checkbox" disabled className="mr-2" /> System tray</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Auto-updates (Zepra can download an update; installing signed updates is planned)</li>
                </ul>
                <h3>Accessibility</h3>
                <ul className="list-none pl-0">
                  <li><input type="checkbox" disabled className="mr-2" /> Screen reader support</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Keyboard navigation</li>
                  <li><input type="checkbox" disabled className="mr-2" /> High contrast mode</li>
                  <li><input type="checkbox" disabled className="mr-2" /> Font scaling</li>
                  <li><input type="checkbox" disabled defaultChecked className="mr-2" /> Reduced motion</li>
                </ul>
                <hr />
                <h2>Next Steps</h2>
                <p>This is the plan, not a promise. The versions after 0.1.0 have no dates yet.</p>
                <ol>
                  <li><strong>0.1.0-beta</strong>: the first Linux version, due 1 January 2027 at 00:00 IST</li>
                  <li><strong>0.2.0-beta</strong>: more missing web APIs, pages in a sandboxed process, signed updates, a Windows package</li>
                  <li><strong>0.3.0-beta</strong>: password manager and import, screen reader support, service workers, a macOS package</li>
                  <li><strong>1.0</strong>: a stable version, after a security review by people outside the project</li>
                </ol>

              </div>
          </div>
        </main>
      </div>

    </div>
  );
}
