import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Video, Film, Music4, RadioTower, FileCode } from 'lucide-react';

export default function MediaDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-rose-500/30 selection:text-rose-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-rose-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-purple-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/media" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-rose-500 to-purple-500 flex items-center justify-center shadow-[0_0_60px_rgba(244,63,94,0.15)]">
                <Video className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">Media Support</h1>
                <span className="text-xs text-gray-500">zeprabrowser/media</span>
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
                <Link href="/docs/media" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-rose-500 bg-gradient-to-r from-rose-500/20 to-transparent outline-none">
                  <Video className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#features" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Features</a>
                <a href="#components" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Components</a>
                <a href="#architecture" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Architecture</a>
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
                <span className="bg-gradient-to-br from-rose-500 via-fuchsia-500 to-purple-500 bg-clip-text text-transparent">Media Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">High-performance video and audio decoding, rendering, and WebRTC integration directly in the browser core layer.</p>
            </header>

            {/* Features */}
            <section id="features" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Capabilities</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-rose-500/20 to-purple-500/20 flex items-center justify-center mb-6">
                    <Film className="w-7 h-7 text-rose-500" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Video Decoding</h3>
                  <p className="text-gray-400 text-sm">GPU-accelerated video decoding via native platform integrations, supporting AV1, VP9, and H.264 profiles.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6">
                    <Music4 className="w-7 h-7 text-purple-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">Audio Engine</h3>
                  <p className="text-gray-400 text-sm">Low-latency audio mixing and rendering with robust nxaudio integration and spatial audio support.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-pink-500/10 rounded-2xl p-8 hover:-translate-y-2 hover:border-pink-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                  <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-pink-500/20 to-rose-500/20 flex items-center justify-center mb-6">
                    <RadioTower className="w-7 h-7 text-pink-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 text-white">WebRTC Support</h3>
                  <p className="text-gray-400 text-sm">Real-time peer-to-peer communication stack natively integrated with the media source manager.</p>
                </div>
              </div>
            </section>

            {/* Components */}
            <section id="components" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Key Components</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-emerald-400">
                      <FileCode className="w-5 h-5" /> video_decoder.hpp
                    </div>
                    <p className="text-sm text-gray-400">Manages hardware-accelerated video frame extraction pipeline and demuxing routines.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-emerald-400">
                      <FileCode className="w-5 h-5" /> audio_decoder.hpp
                    </div>
                    <p className="text-sm text-gray-400">Handles sample rate conversions, buffering, and interfacing with the platform audio sink.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-emerald-400">
                      <FileCode className="w-5 h-5" /> media_player.hpp
                    </div>
                    <p className="text-sm text-gray-400">The primary component binding HTML5 &lt;video&gt; and &lt;audio&gt; tags to the underlying decoders.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-emerald-400">
                      <FileCode className="w-5 h-5" /> webrtc_manager.hpp
                    </div>
                    <p className="text-sm text-gray-400">Establishes peer connections, manages ICE candidates, and routes media streams contextually.</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-2 font-mono text-emerald-400">
                      <FileCode className="w-5 h-5" /> media_source.hpp
                    </div>
                    <p className="text-sm text-gray-400">Manages HTTP byte range requests, adaptive bitrate streaming (HLS/DASH), and cache buffering.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Architecture ASCII */}
            <section id="architecture" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Pipeline Architecture</h2>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(244,63,94,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-emerald-400 font-bold">Browser Core</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>  HTMLMediaElement (src/dom)  <span className="text-gray-500">&lt;--&gt;</span>  WebCore Binding     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span> <span className="text-rose-500 font-bold">media_player.cpp</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                  <span className="text-rose-500 font-bold">Media Subsystem</span>                       <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">┌──────────────┐</span>           <span className="text-gray-600">┌─────────────────┐</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">│</span> <span className="text-blue-400 font-bold">media_source</span> <span className="text-gray-600">│</span><span className="text-gray-500">───────────▶</span><span className="text-gray-600">│</span> <span className="text-purple-400 font-bold">webrtc_manager</span> <span className="text-gray-600">│</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">└──────┬───────┘</span>           <span className="text-gray-600">└─────────────────┘</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>            <span className="text-gray-600">│</span> <span className="text-gray-500">Demuxer</span>                                   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>            <span className="text-gray-600">▼</span>                                           <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">┌──────────────┐</span>           <span className="text-gray-600">┌─────────────────┐</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">│</span><span className="text-pink-400 font-bold">video_decoder</span> <span className="text-gray-600">│</span>           <span className="text-gray-600">│</span>  <span className="text-amber-400 font-bold">audio_decoder</span>  <span className="text-gray-600">│</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>     <span className="text-gray-600">└──────┬───────┘</span>           <span className="text-gray-600">└─────────┬───────┘</span>     <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────│─────────────────────────────│─────────────┘</span><br/>
             <span className="text-gray-600">▼</span> <span className="text-gray-500">Frames</span>                      <span className="text-gray-600">▼</span> <span className="text-gray-500">PCM Audio</span><br/>
<span className="text-gray-600">┌────────────┴─────────────┐</span>   <span className="text-gray-600">┌───────────┴─────────────┐</span><br/>
<span className="text-gray-600">│</span>   <span className="text-rose-400 font-bold">GPU Texture Uploader</span>   <span className="text-gray-600">│</span>   <span className="text-gray-600">│</span>    <span className="text-cyan-400 font-bold">Native Audio Sink</span>    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────────┘</span>   <span className="text-gray-600">└─────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser Media Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
