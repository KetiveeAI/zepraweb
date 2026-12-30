import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Blocks, Command } from 'lucide-react';

export default function ApiBlockedDoc() {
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
                      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white to-gray-400 tracking-tight">APIs Blocked by Design</h1>
                      <p className="text-purple-400 mt-2 text-sm font-mono tracking-wide">APIs that Zepra leaves out, and why</p>
                  </div>
              </div>

              <div 
                className="prose prose-invert prose-purple min-w-full max-w-none prose-h2:border-b prose-h2:border-white/10 prose-h2:pb-2 prose-a:text-purple-400 hover:prose-a:text-purple-300 prose-pre:bg-[#12121a] prose-pre:border prose-pre:border-white/5 prose-pre:rounded-xl"
                dangerouslySetInnerHTML={{ __html: "<h1>Zepra Browser - Blocked APIs (By Design)</h1>\n<blockquote>\n<p><strong>How it works</strong>: Zepra 0.1.0-beta blocks these APIs by leaving them out. There is no code for them in the browser, so a page cannot reach them. They are left out because of the risks listed here.</p>\n</blockquote>\n<h2>❌ Hardware Access APIs</h2>\n<table>\n<thead>\n<tr>\n<th>API</th>\n<th>Risk</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>WebUSB</strong></td>\n<td>Kernel-adjacent, device takeover</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>WebBluetooth</strong></td>\n<td>BLE device attacks, tracking</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>WebSerial</strong></td>\n<td>Serial port access</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>WebHID</strong></td>\n<td>Raw HID device access</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>WebNFC</strong></td>\n<td>NFC tag manipulation</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>Local Font Access</strong></td>\n<td>Fingerprinting vector</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>File System Access</strong></td>\n<td>Access to your files</td>\n<td>🚫 Not offered</td>\n</tr>\n</tbody>\n</table>\n<h2>❌ Tracking / Ad-Tech APIs</h2>\n<table>\n<thead>\n<tr>\n<th>API</th>\n<th>Risk</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>Topics API</strong></td>\n<td>Interest-based tracking</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>Attribution Reporting</strong></td>\n<td>Cross-site tracking</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>Fenced Frames</strong></td>\n<td>Tracking containers</td>\n<td>🚫 Not offered</td>\n</tr>\n<tr>\n<td><strong>Shared Storage</strong></td>\n<td>Cross-origin state</td>\n<td>🚫 Not offered</td>\n</tr>\n</tbody>\n</table>\n<h2>⏳ Not Implemented Yet</h2>\n<p>These are missing, not blocked.</p>\n<table>\n<thead>\n<tr>\n<th>API</th>\n<th>Reason</th>\n<th>Status</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>WebRTC</strong></td>\n<td>Massive attack surface</td>\n<td>⏳ Future</td>\n</tr>\n<tr>\n<td><strong>WebXR</strong></td>\n<td>Niche use case</td>\n<td>⏳ Future</td>\n</tr>\n<tr>\n<td><strong>WebTransport</strong></td>\n<td>Experimental</td>\n<td>⏳ Future</td>\n</tr>\n</tbody>\n</table>\n<hr />\n<h2>What a Page Sees</h2>\n<p>The objects of these APIs are <code>undefined</code>:</p>\n<pre><code class=\"language-javascript\">navigator.usb       // undefined\nnavigator.bluetooth // undefined\nnavigator.serial    // undefined\nnavigator.hid       // undefined\n</code></pre>\n<h2>Notifications and Location</h2>\n<p>These two exist, but Zepra has no permission prompt yet, so every request is refused.</p>\n<h2>What This Does Not Protect Against</h2>\n<p>Fewer APIs leave less to attack, but the beta is not hardened. Pages are not isolated in separate processes, there is no operating system sandbox around them, and nobody outside the project has audited Zepra. Keep another browser for banking, health and work accounts.</p>\n<p>See <a href=\"/docs/api-support\">API Support</a> for what pages can use.</p>\n" }}
              />
          </div>
        </main>
      </div>
    </div>
  );
}
