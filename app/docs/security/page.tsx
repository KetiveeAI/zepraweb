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
                      <p className="text-emerald-400 mt-2 text-sm font-mono tracking-wide">What Zepra 0.1.0-beta Does and Does Not Do</p>
                  </div>
              </div>

              <div className="prose prose-invert prose-emerald min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-h3:text-emerald-400 prose-a:text-emerald-400 hover:prose-a:text-emerald-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl">

                  <h1>Zepra Browser Security</h1>
                  <div className="p-6 rounded-2xl border border-amber-500/30 mb-10 text-sm bg-amber-500/5">
                      <p className="!mt-0"><strong>Read this first.</strong> Zepra is new. Pages are <strong>not</strong> isolated in separate processes, and there is no operating system sandbox around them. Nobody outside the project has audited Zepra.</p>
                      <p className="!mb-0">Keep another browser for banking, health, work accounts and anything else you could not afford to lose.</p>
                  </div>
                  <p>This page lists the rules the beta applies, and marks the parts that are only a design.</p>

                  <h2>🛡️ What the Beta Does</h2>
                  <ul>
                      <li>Checks HTTPS certificates, and remembers sites that ask for HTTPS only (HSTS)</li>
                      <li>Applies the CORS and mixed-content rules</li>
                      <li>Enforces the <code>SameSite</code>, <code>HttpOnly</code> and <code>Secure</code> cookie rules</li>
                      <li>Applies the <code>sandbox</code> attribute of frames, <code>X-Frame-Options</code> and the frame rules of a Content Security Policy</li>
                      <li>Blocks pop-ups that you did not ask for with a click or key press</li>
                      <li>Refuses every request for notifications and location</li>
                  </ul>

                  <h2>⚠️ What the Beta Does Not Do</h2>
                  <ul>
                      <li>Separate processes for sites, or an operating system sandbox. See the <Link href="/docs/sandbox">sandbox design</Link></li>
                      <li>The other rules of a Content Security Policy, such as <code>script-src</code> and <code>connect-src</code></li>
                      <li>Private windows. A Guest account keeps its data until you erase it</li>
                      <li>Encryption of saved cookies. On Linux, only your own user account can read the file</li>
                      <li>General tracking protection or built-in ad blocking. A <Link href="/docs/extensions">pack</Link> can add block rules</li>
                  </ul>

                  <hr />

                  <h2>🚫 Content Policy</h2>
                  <h3>How the Beta Treats Content</h3>
                  <div className="overflow-x-auto my-6">
                      <table className="min-w-full text-sm">
                          <thead>
                              <tr className="border-b border-white/10 text-left">
                                  <th className="py-3 px-4 text-white font-semibold">Content Type</th>
                                  <th className="py-3 px-4 text-white font-semibold">Action</th>
                                  <th className="py-3 px-4 text-white font-semibold">Note</th>
                              </tr>
                          </thead>
                          <tbody className="divide-y divide-white/5">
                              <tr>
                                  <td className="py-3 px-4">Third-party cookies</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Limited by SameSite</td>
                                  <td className="py-3 px-4">Not blocked as a group</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Popup windows</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Need a click or key press</td>
                                  <td className="py-3 px-4">You can allow them for a site</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Muted video that starts by itself</td>
                                  <td className="py-3 px-4 text-emerald-400 font-semibold">Allowed</td>
                                  <td className="py-3 px-4">It makes no sound</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Sound that starts by itself</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Needs a click or key press</td>
                                  <td className="py-3 px-4">You can change this in Settings or for a site</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Notifications and location</td>
                                  <td className="py-3 px-4 text-red-400 font-bold">Always refused</td>
                                  <td className="py-3 px-4">There is no permission prompt yet</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Downloads without a click</td>
                                  <td className="py-3 px-4 text-amber-400 font-semibold">Zepra asks you first</td>
                                  <td className="py-3 px-4">You can block downloads for a site</td>
                              </tr>
                              <tr>
                                  <td className="py-3 px-4">Redirect chains</td>
                                  <td className="py-3 px-4 text-emerald-400 font-semibold">Max 10 hops</td>
                                  <td className="py-3 px-4">Stops endless redirects</td>
                              </tr>
                          </tbody>
                      </table>
                  </div>

                  <hr />

                  <h2>📢 Ad Behavior Policy</h2>
                  <p><strong>This is a design. It is not in the beta.</strong> Zepra 0.1.0-beta does not look at how ads behave and blocks none of these by itself.</p>
                  
                  <div className="overflow-x-auto my-6">
                      <table className="min-w-full text-sm">
                          <thead>
                              <tr className="border-b border-white/10 text-left">
                                  <th className="py-3 px-4 text-white font-semibold">Ad Behavior</th>
                                  <th className="py-3 px-4 text-white font-semibold">Intended Action</th>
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
                      <li><strong>SameSite:</strong> Lax when a site does not say</li>
                      <li><strong>Requests to another site:</strong> carry only cookies marked <code>SameSite=None; Secure</code>. When you follow a link, Lax cookies are sent too</li>
                      <li><strong>HttpOnly:</strong> scripts can neither read nor set these cookies</li>
                      <li><strong>Kept on disk:</strong> cookies with an expiry date, for at most 400 days. Session cookies are dropped when Zepra closes</li>
                      <li><strong>Partitioning by site:</strong> not in the beta</li>
                      <li><strong>Per site:</strong> you can block cookies for a site in its site panel</li>
                  </ul>

                  <hr />

                  <h2>📜 Limits on Page Scripts</h2>
                  <h3>Restricted APIs</h3>
<pre><code className="language-javascript">{`document.cookie;                 // No HttpOnly cookies
window.open();                   // Needs a click or key press
Notification.requestPermission();// Always "denied"
navigator.geolocation;           // Always refused`}</code></pre>

                  <h3>Limited APIs</h3>
                  <ul>
                      <li><code>alert()</code>, <code>confirm()</code>, <code>prompt()</code>: from the third dialog within 10 seconds, you can stop the page from opening more. Dialogs from background tabs are dismissed</li>
                      <li><code>window.open()</code>: one new tab per click</li>
                      <li>Navigation by scripts: 200 in 10 seconds</li>
                  </ul>

                  <h2>🐞 Report a Security Problem</h2>
                  <p>Please do not open a public issue for a security problem. Write to <a href="mailto:support@ketivee.com">support@ketivee.com</a>, and say what you did and what happened.</p>
                  
              </div>
          </div>
        </main>
      </div>
    </div>
  );
}
