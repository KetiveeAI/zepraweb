import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, DatabaseBackup, Database, Server, Cookie, HardDrive, Lock, ShieldAlert } from 'lucide-react';

export default function StorageDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-sky-500/30 selection:text-sky-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-sky-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-purple-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/storage" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-purple-500 flex items-center justify-center shadow-[0_0_60px_rgba(14,165,233,0.15)]">
                <DatabaseBackup className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Storage</h1>
                <span className="text-xs text-gray-500">zeprabrowser/storage</span>
              </div>
            </Link>
          </div>
          <nav className="p-4 space-y-8">
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">Documentation</span>
              <div className="mt-2 space-y-1">
                <Link href="/docs" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all outline-none">
                  <LayoutGrid className="w-4 h-4 text-purple-500" /> Main Hub
                </Link>
                <Link href="/docs/storage" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-sky-500 bg-gradient-to-r from-sky-500/20 to-transparent outline-none">
                  <DatabaseBackup className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Capabilities</a>
                <a href="#architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Data Structures</a>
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
                <span className="bg-gradient-to-br from-sky-500 via-purple-500 to-fuchsia-500 bg-clip-text text-transparent">Storage Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Where Zepra keeps cookies, LocalStorage, SessionStorage, IndexedDB and the HTTP cache. All of it is kept on your computer.</p>
            </header>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Capabilities</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-sky-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-sky-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Database className="w-8 h-8 text-sky-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">IndexedDB Implementation</h3>
                  <p className="text-gray-400 text-sm">Object stores, indexes and transactions, kept on disk with one file per origin. It works in pages, but not in workers yet. Blob and File values cannot be stored.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Server className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Key-Value Stores</h3>
                  <p className="text-gray-400 text-sm">LocalStorage is saved on disk, one file per origin. SessionStorage stays in memory and belongs to its tab.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Cookie className="w-8 h-8 text-amber-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Cookie Jar</h3>
                  <p className="text-gray-400 text-sm">SameSite, HttpOnly and Secure are enforced. Cookies with an expiry date are saved on disk. Session cookies are dropped when Zepra closes.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <HardDrive className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Disk Cache</h3>
                  <p className="text-gray-400 text-sm">HTTP answers are kept for reuse: up to 64 MB in memory and 256 MB on disk. Private answers are never written to disk.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Lock className="w-8 h-8 text-rose-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Quota Management</h3>
                  <p className="text-gray-400 text-sm">Each origin may keep 5 MB in LocalStorage, 5 MB in SessionStorage and 512 MB in IndexedDB.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <ShieldAlert className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">No Private Windows Yet</h3>
                  <p className="text-gray-400 text-sm">The beta has no private browsing. A Guest account keeps its data in a separate folder, but that data stays until you erase it.</p>
                </div>
              </div>
            </section>

            {/* Architecture Architecture */}
            <section id="architecture" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Data Topography</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-sky-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(14,165,233,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                  <span className="text-sky-500 font-bold">User Profile Directory</span>                <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-500">~/.config/zepra/</span>                                       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span> <span className="text-emerald-400 font-bold">Cookies (text file)</span>                                    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ cookies.txt (only cookies with an expiry date)</span>    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ hsts.txt (sites that must use HTTPS)</span>              <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-fuchsia-400 font-bold">Local Storage (one file per origin)</span>                    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ localStorage/https%3A%2F%2Fexample.com</span>            <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">│      .localstorage</span>                                 <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-cyan-400 font-bold">IndexedDB (one file per origin)</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ IndexedDB/https%3A%2F%2Fexample.com.indexeddb</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-amber-400 font-bold">HTTP Cache (one file per entry)</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ cache/http/</span>                                       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-purple-400 font-bold">Browser Data</span>                                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-500">├─ history.tsv, bookmarks.tsv, session.tsv</span>           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
              <p className="text-gray-400 text-sm mt-6">These files are not encrypted. On Linux, the cookie file can be read only by your own user account. Local accounts and Guest have folders of their own.</p>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Storage Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
