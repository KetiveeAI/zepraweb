import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Headphones, Activity, Speaker, Mic, Sliders } from 'lucide-react';

export default function NxAudioDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-purple-500/30 selection:text-purple-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-purple-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-pink-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/nxaudio" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-[0_0_60px_rgba(139,92,246,0.15)]">
                <Headphones className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">nxaudio</h1>
                <span className="text-xs text-gray-500">zeprabrowser/media/nxaudio</span>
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
                <Link href="/docs/nxaudio" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-purple-500 bg-gradient-to-r from-purple-500/20 to-transparent outline-none">
                  <Headphones className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Capabilities</a>
                <a href="#pipeline" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Audio Pipeline</a>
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
                <span className="bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500 bg-clip-text text-transparent">nxaudio Engine</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">Low-latency precision audio mixing, spatial processing, and rendering stack for NeolyxOS and ZepraBrowser.</p>
            </header>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Core Capabilities</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Activity className="w-8 h-8 text-purple-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Low Latency DSP</h3>
                  <p className="text-gray-400 text-sm">Real-time scheduling prioritized by the OS kernel to prevent buffer underruns.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-pink-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-pink-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Speaker className="w-8 h-8 text-pink-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Spatial Audio</h3>
                  <p className="text-gray-400 text-sm">3D panning, ambisonics, and HRTF implementations for immersive WebXR support.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Mic className="w-8 h-8 text-rose-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Web Audio API</h3>
                  <p className="text-gray-400 text-sm">AudioNode graph routing, Custom AudioWorklets, and precise sample-level scheduling.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Sliders className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Effects & Mixing</h3>
                  <p className="text-gray-400 text-sm">Hardware-accelerated convolution reverbs, dynamic compressors, and oscillators.</p>
                </div>
              </div>
            </section>

            {/* Pipeline Execution */}
            <section id="pipeline" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Audio Graph Pipeline</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(139,92,246,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-purple-500 font-bold">ZepraBrowser (DOM)</span>                  <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  <span className="text-gray-500">JavaScript:</span> <span className="text-purple-400 font-bold">new AudioContext()</span> <span className="text-gray-400">-&gt;</span> <span className="text-pink-400 font-bold">Context bindings</span>      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span> <span className="text-gray-500">C++ IPC / Internal calls</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-purple-500 font-bold">nxaudio Engine</span>                      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">┌─────────────┐</span>    <span className="text-gray-600">┌──────────────┐</span>   <span className="text-gray-600">┌──────────┐</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">│</span> <span className="text-blue-400 font-bold">AudioSource</span> <span className="text-gray-600">│</span><span className="text-gray-400">─▶</span><span className="text-gray-400">─▶</span><span className="text-gray-600">│</span> <span className="text-fuchsia-400 font-bold">AudioNode</span> <span className="text-gray-600">(s)│</span><span className="text-gray-400">─▶</span><span className="text-gray-400">─▶</span><span className="text-gray-600">│</span> <span className="text-pink-400 font-bold">DSP Mixer</span><span className="text-gray-600">│</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>   <span className="text-gray-600">└─────────────┘</span>    <span className="text-gray-600">└──────────────┘</span>   <span className="text-gray-600">└────┬─────┘</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-500">(File/Mic)</span>          <span className="text-gray-500">(Gain/Biquad)</span>        <span className="text-gray-600">│</span>         <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────────────────────────────│─────────┘</span><br/>
                                               <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌──────────────────────────────────────────────▼─────────┐</span><br/>
<span className="text-gray-600">│</span>                   <span className="text-emerald-400 font-bold">NeolyxOS Kernel</span>                      <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span> <span className="text-gray-400">Hardware ALSA/Pulse bindings (POSIX abstraction)</span>       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser nxaudio Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
