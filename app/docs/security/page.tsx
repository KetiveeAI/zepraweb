import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, ShieldCheck, BookOpen, Layers } from 'lucide-react';

export default function SecurityModelDoc() {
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
                <Link href="/docs/guide" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <BookOpen className="w-4 h-4" /> Developer Guide
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Overview</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs/architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Architecture</Link>
                <Link href="/docs/filetree" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Complete File Tree</Link>
                <Link href="/docs/developer-tools" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Developer Tools</Link>
                <Link href="/docs/security" className="flex items-center gap-3 px-3 py-2 text-sm text-emerald-400 bg-emerald-500/10 rounded-lg transition-all border-l-2 border-emerald-500 pl-6">Security Model</Link>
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
                      <ShieldCheck className="w-10 h-10 text-emerald-400" />
                  </div>
                  <div>
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">Security Model</h1>
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">Strict Mode Protocol</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                  <h1>Zepra Browser — Strict Mode Security Policy</h1>
                  <p>Zepra operates in <strong>Strict Mode by default</strong>, prioritizing:</p>
                  <ul>
                      <li>User privacy</li>
                      <li>Predictable behavior</li>
                      <li>Performance stability</li>
                      <li>Reduced attack surface</li>
                  </ul>
                  <p>Strict Mode is designed to prevent abuse while preserving core web functionality.</p>
                  
                  <hr />
                  
                  <h2>🛡️ Strict Web Rules</h2>
                  <p>Strict Mode protects users from:</p>
                  <ul>
                      <li>Cross-site tracking</li>
                      <li>Cookie theft</li>
                      <li>Malicious redirects</li>
                      <li>Spam prompts and overlays</li>
                      <li>UX manipulation</li>
                  </ul>

                  <hr />

                  <h2>🚫 Content Policy</h2>
                  <h3>Blocked or Restricted Content</h3>
                  <div className="overflow-x-auto my-6">
                      <table className="min-w-full text-sm">
                          <thead>
                              <tr className="border-b border-white/10 text-left">
                                  <th className="py-3 px-4 text-white font-semibold">Content Type</th>
                                  <th className="py-3 px-4 text-white font-semibold">Action</th>
                                  <th className="py-3 px-4 text-white font-semibold">Reason</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                              <tr>
                                  <td className="py-3 px-4">Third-party cookies</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">BLOCK</td>
                                  <td className="py-3 px-4">Tracking prevention</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Popup windows</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Require user gesture</td>
                                  <td className="py-3 px-4">Anti-spam</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Auto-playing media</td>
                                  <td className="py-3 px-4 text-emerald-400 font-semibold">Muted by default</td>
                                  <td className="py-3 px-4">UX protection</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Audio playback</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Requires user gesture</td>
                                  <td className="py-3 px-4">Abuse prevention</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Notification prompts</td>
                                  <td className="py-3 px-4 text-emerald-400 font-semibold">1 per session</td>
                                  <td className="py-3 px-4">Anti-spam</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Downloads</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Require user gesture</td>
                                  <td className="py-3 px-4">Malware prevention</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Redirect chains</td>
                                  <td className="py-3 px-4 text-emerald-400 font-semibold">Max 3 hops</td>
                                  <td className="py-3 px-4">Anti-phishing</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>

                  <hr />

                  <h2>📢 Ad Behavior Policy</h2>
                  <p>Zepra enforces <strong>behavior-based ad rules</strong> at the engine level, not ad blocking via lists.</p>
                  
                  <div className="overflow-x-auto my-6">
                      <table className="min-w-full text-sm">
                          <thead>
                              <tr className="border-b border-white/10 text-left">
                                  <th className="py-3 px-4 text-white font-semibold">Ad Behavior</th>
                                  <th className="py-3 px-4 text-white font-semibold">Action</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                              <tr>
                                  <td className="py-3 px-4">Overlay ads (cover content)</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">BLOCK</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Interstitial ads (pre-content)</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">BLOCK</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Auto-expanding ads</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">BLOCK</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Fake close buttons</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">BLOCK</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Inline static ads</td>
                                  <td className="py-3 px-4 text-emerald-400 font-bold">ALLOW</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Sidebar ads</td>
                                  <td className="py-3 px-4 text-emerald-400 font-bold">ALLOW</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>

                  <hr />

                  <h2>🔒 Cookie Policy</h2>
                  <ul className="space-y-2">
                      <li><strong>Default:</strong> First-party only</li>
                      <li><strong>Third-party:</strong> BLOCKED</li>
                      <li><strong>SameSite:</strong> Strict (default)</li>
                      <li><strong>HttpOnly:</strong> Enforced for sensitive cookies</li>
                      <li><strong>Partitioning:</strong> Per top-level origin</li>
                  </ul>

                  <h3>Cookie Theft Prevention</h3>
                  <ul>
                      <li>No <code>document.cookie</code> access in cross-origin contexts</li>
                      <li>Cookie access restricted to same-site frames</li>
                      <li>Automatic expiry heuristics for tracking behavior</li>
                  </ul>

                  <hr />

                  <h2>📜 ZepraScript Restrictions</h2>
                  <h3>Blocked or Restricted APIs (Strict Mode)</h3>
<pre><code className="language-javascript">{`document.cookie;                 // Blocked in cross-origin
window.open();                   // Requires user gesture
Notification.requestPermission();// Limited calls
navigator.geolocation;           // Coarse accuracy only`}</code></pre>

                  <h3>Rate-Limited APIs</h3>
                  <ul>
                      <li><code>alert()</code>: 3 per page</li>
                      <li><code>confirm()</code>: 3 per page</li>
                      <li><code>prompt()</code>: 1 per page</li>
                      <li><code>window.open()</code>: 1 per gesture</li>
                  </ul>

                  <h2>⚙️ Implementation Model</h2>
                  <h3>ContentPolicy Interface</h3>
<pre><code className="language-cpp">{`class ContentPolicy {
public:
    enum class Mode { Strict, Compatible };

    bool allowThirdPartyCookies() const;
    bool allowPopups() const;
    bool allowAutoplayMuted() const;
    bool allowAudioPlayback() const;
    int maxRedirects() const;
};`}</code></pre>
                  
              </div>
          </div>
        </main>
      </div>
    </div>
  );
}
