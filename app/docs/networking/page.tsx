import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, Network, LayoutGrid, Globe, Lock, Activity, FileCode } from 'lucide-react';

export default function NetworkingDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-blue-500/30 selection:text-blue-200 font-sans">
      {/* Background Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-blue-500/5 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-cyan-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/networking" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.15)]">
                <Network className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Networking</h1>
                <span className="text-xs text-gray-500">zeprabrowser/networking</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Documentation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all">
                  <LayoutGrid className="w-4 h-4 text-purple-500" /> Main Hub
                </Link>
                <Link href="/docs/networking" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-blue-500 bg-gradient-to-r from-blue-500/20 to-transparent">
                  <Network className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Features</a>
                <a href="#limits" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Not in the Beta</a>
                <a href="#components" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Components</a>
                <a href="#flow" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6">Request Flow</a>
              </div>
            </div>
          </nav>
        </aside>

        {/* Dynamic Content */}
        <main className="md:ml-72 flex-1 min-w-0 min-h-screen">
          <div className="max-w-5xl mx-auto px-8 py-20 relative z-10">
            {/* Hero Section */}
            <header className="mb-24 text-center">
              <h1 className="text-6xl md:text-7xl font-extrabold mb-6">
                <span className="bg-gradient-to-br from-blue-500 via-cyan-500 to-emerald-500 bg-clip-text text-transparent">Network Stack</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Zepra&apos;s own networking code: HTTP/1.1, TLS, WebSocket, cookies and caching. HTTP/2 and HTTP/3 are not supported yet.</p>
            </header>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Capabilities</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-blue-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-6">
                    <Globe className="w-7 h-7 text-blue-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">HTTP Client</h3>
                  <p className="text-gray-400 text-sm">HTTP/1.1 with connections kept open for reuse. Pages load several files at once over several connections.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-teal-500/20 flex items-center justify-center mb-6">
                    <Lock className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">TLS/SSL Security</h3>
                  <p className="text-gray-400 text-sm">TLS 1.2 and 1.3 through OpenSSL. Certificates are checked, and sites that ask for HTTPS only (HSTS) are remembered.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-teal-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-teal-500/20 to-emerald-500/20 flex items-center justify-center mb-6">
                    <Activity className="w-7 h-7 text-teal-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">WebSockets</h3>
                  <p className="text-gray-400 text-sm">Pages and workers can hold live two-way connections. EventSource and sendBeacon also work.</p>
                </div>
              </div>
            </section>

            {/* Limits */}
            <section id="limits" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Not in the Beta</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/30 rounded-2xl p-8">
                <ul className="list-disc pl-5 space-y-2 text-sm text-gray-400">
                  <li>HTTP/2, HTTP/3, WebTransport and DNS over HTTPS.</li>
                  <li>Service workers and the Cache API, so sites cannot work offline through them.</li>
                  <li>The rules of a Content Security Policy about what a page may load, such as <code>connect-src</code>. CORS and mixed-content rules are applied.</li>
                </ul>
              </div>
            </section>

            {/* Components */}
            <section id="components" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Key Components</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/10 rounded-2xl p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-cyan-400">
                      <FileCode className="w-5 h-5" /> http_client.hpp
                    </div>
                    <p className="text-sm text-gray-400">Sends HTTP/1.1 requests, reads the answers and keeps idle connections for the next request to the same host.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-cyan-400">
                      <FileCode className="w-5 h-5" /> dns_resolver.hpp
                    </div>
                    <p className="text-sm text-gray-400">Looks up host names through the operating system and remembers the answers in memory.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-cyan-400">
                      <FileCode className="w-5 h-5" /> http_cache_glue.hpp
                    </div>
                    <p className="text-sm text-gray-400">Follows HTTP caching headers, asks the server whether an old copy is still good, and keeps answers in memory and on disk.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-cyan-400">
                      <FileCode className="w-5 h-5" /> fetch_pool.hpp
                    </div>
                    <p className="text-sm text-gray-400">Runs a page&apos;s downloads on a limited number of threads, with a limit per host. Style sheets that hold up the page go first.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-cyan-400">
                      <FileCode className="w-5 h-5" /> cookie_manager.hpp
                    </div>
                    <p className="text-sm text-gray-400">Stores and sends cookies, and enforces the SameSite, Secure and HttpOnly rules. Cookies with an expiry date are saved to disk.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Flow Architecture */}
            <section id="flow" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Asset Request Flow</h2>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-blue-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(59,130,246,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌───────────────────────┐</span><br/>
<span className="text-gray-600">│</span> WebCore (DOM / CSS)   <span className="text-gray-600">│</span>  <span className="text-gray-500">e.g. {`<img src="xyz.jpg">`}</span><br/>
<span className="text-gray-600">└──────────┬────────────┘</span><br/>
           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌──────────▼────────────┐</span><br/>
<span className="text-gray-600">│</span> <span className="text-blue-500 font-bold">fetch_pool.cpp</span>        <span className="text-gray-600">│</span> <span className="text-gray-500">Orders by priority</span><br/>
<span className="text-gray-600">└──────────┬────────────┘</span><br/>
           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌──────────▼────────────┐</span>    <span className="text-gray-600">┌───────────────────┐</span><br/>
<span className="text-gray-600">│</span>  <span className="text-cyan-400 font-bold">http_cache_glue.cpp</span>  <span className="text-gray-600">├────▶</span> Disk / Mem Cache  <span className="text-gray-600">│</span> <span className="text-emerald-400 font-bold">(If fresh: no request is sent)</span><br/>
<span className="text-gray-600">└──────────┬────────────┘</span>    <span className="text-gray-600">└───────────────────┘</span><br/>
           <span className="text-gray-600">│</span> <span className="text-amber-400 font-bold">(If Miss)</span><br/>
<span className="text-gray-600">┌──────────▼────────────┐</span>    <span className="text-gray-600">┌───────────────────┐</span><br/>
<span className="text-gray-600">│</span>   <span className="text-teal-400 font-bold">dns_resolver.cpp</span>    <span className="text-gray-600">├────▶</span> Local DNS Cache   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────┬────────────┘</span>    <span className="text-gray-600">└───────────────────┘</span><br/>
           <span className="text-gray-600">│</span> <span className="text-gray-500">Yields IP Endpoint</span><br/>
<span className="text-gray-600">┌──────────▼────────────┐</span>    <span className="text-gray-600">┌───────────────────┐</span><br/>
<span className="text-gray-600">│</span>    <span className="text-blue-500 font-bold">http_client.cpp</span>    <span className="text-gray-600">├────▶</span>  <span className="text-purple-400 font-bold">ssl_context.cpp</span>  <span className="text-gray-600">│</span> <span className="text-gray-500">TLS Handshake</span><br/>
<span className="text-gray-600">└──────────┬────────────┘</span>    <span className="text-gray-600">└─────────┬─────────┘</span><br/>
           <span className="text-gray-600">│</span>                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">◀──────────┴───────────────────────────┴─────────────▶</span>  <span className="text-emerald-400 font-bold">Remote Server / TCP Socket</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Networking Stack</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
