import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Home, LayoutGrid, Layers, Cpu, Monitor, FastForward, ImageIcon, Database, Layout } from 'lucide-react';

export default function WebGpuDoc() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-gray-100 antialiased selection:bg-amber-500/30 selection:text-amber-200 font-sans">
      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 right-1/4 w-[37.5rem] h-[37.5rem] bg-amber-500/5 rounded-full blur-[150px] animate-[pulse_8s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-0 left-1/4 w-[31.25rem] h-[31.25rem] bg-red-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Main Content Layout */}
      <div className="relative z-10 flex w-full">
        {/* Navigation Sidebar */}
        <aside className="fixed left-0 top-0 w-72 h-screen bg-[#12121a]/90 backdrop-blur-xl border-r border-white/5 z-50 overflow-y-auto hidden md:block">
          <div className="p-6 border-b border-white/5">
            <Link href="/docs/webgpu" className="flex items-center gap-3 w-full hover:opacity-80 transition-opacity">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-red-500 flex items-center justify-center shadow-[0_0_60px_rgba(245,158,11,0.15)]">
                <Layers className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-lg text-white">webGpu</h1>
                <span className="text-xs text-gray-500">zeprabrowser/webGpu</span>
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
                <Link href="/docs/webgpu" className="flex items-center gap-3 px-3 py-2 text-sm text-white rounded-lg border-l-2 border-amber-500 bg-gradient-to-r from-amber-500/20 to-transparent outline-none">
                  <Layers className="w-4 h-4" /> Overview
                </Link>
              </div>
            </div>
            <div>
              <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-500 px-3">This Page</span>
              <div className="mt-2 space-y-1">
                <a href="#pipeline" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Core Pipeline</a>
                <a href="#components" className="flex items-center gap-3 px-3 py-2 text-sm text-gray-400 hover:text-white rounded-lg hover:bg-white/5 transition-all pl-6 outline-none">Modules</a>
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
                <span className="bg-gradient-to-br from-amber-500 via-rose-500 to-purple-500 bg-clip-text text-transparent">webGpu Subsystem</span>
              </h1>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">A design for the WebGPU API in Zepra. It is not in the browser yet.</p>
            </header>

            {/* Status of the beta */}
            <div className="bg-amber-500/5 border border-amber-500/30 rounded-2xl p-6 mb-16">
              <h2 className="text-lg font-semibold mb-2 text-amber-400">WebGPU does not work in the beta. WebGL does.</h2>
              <p className="text-gray-300 text-sm">Code for WebGPU is in <code>source/webGpu/</code>, but it is not part of the build, so pages in Zepra 0.1.0-beta cannot use it. This page describes the design. WebGL 1 and WebGL 2 work today. They are a separate part of the browser, in webCore and NXRender, and libraries such as three.js, Babylon.js and PixiJS were checked beside Chrome.</p>
            </div>

            {/* Internal Modules */}
            <section id="components" className="mb-24">
              <h2 className="text-3xl font-bold text-center mb-8 text-white">Planned Classes</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-amber-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Cpu className="w-8 h-8 text-amber-500 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">GPUDevice</h3>
                  <p className="text-gray-400 text-sm">The device a page asks for. It makes buffers, textures, shaders and pipelines.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-rose-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-rose-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Monitor className="w-8 h-8 text-rose-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">GPUAdapter</h3>
                  <p className="text-gray-400 text-sm">Describes the graphics card and hands out a device.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-purple-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <FastForward className="w-8 h-8 text-purple-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">Pipelines</h3>
                  <p className="text-gray-400 text-sm">GPURenderPipeline and GPUComputePipeline: the state for drawing and for compute work.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-emerald-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-emerald-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <ImageIcon className="w-8 h-8 text-emerald-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">GPUTexture</h3>
                  <p className="text-gray-400 text-sm">Images in GPU memory, to read from or draw into.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-fuchsia-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-fuchsia-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Database className="w-8 h-8 text-fuchsia-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">GPUBuffer</h3>
                  <p className="text-gray-400 text-sm">Vertex, index, uniform and staging data in GPU memory.</p>
                </div>
                <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-cyan-500/10 rounded-2xl p-6 hover:-translate-y-2 hover:border-cyan-500/50 hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300 group">
                  <Layout className="w-8 h-8 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-lg font-semibold mb-2 text-white">GPUQueue</h3>
                  <p className="text-gray-400 text-sm">Takes recorded command buffers and sends them to the GPU.</p>
                </div>
              </div>
            </section>

            {/* Pipeline Execution */}
            <section id="pipeline" className="mb-24">
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-3xl font-bold text-white">Planned Execution Hierarchy</h2>
                <div className="h-px bg-white/10 flex-1"></div>
              </div>
              <div className="bg-[#1a1a24]/80 backdrop-blur-xl border border-amber-500/20 rounded-2xl p-8 shadow-[0_0_60px_rgba(245,158,11,0.15)] overflow-x-auto">
                <pre className="text-xs md:text-sm font-mono text-gray-400 bg-transparent p-0 m-0 leading-relaxed">
<span className="text-amber-500 font-bold">ZepraBrowser (DOM)</span><br/>
         <span className="text-gray-600">│</span><br/>
         <span className="text-gray-600">▼</span><br/>
<span className="text-gray-600">┌────────────────────────────────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-rose-400 font-bold">Context Initializer</span>                 <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                <span className="text-gray-500">canvas.getContext('webgpu')</span>             <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└───────────────────────────┬────────────────────────────┘</span><br/>
                            <span className="text-gray-600">│</span> <span className="text-gray-500">Bindings</span><br/>
<span className="text-gray-600">┌───────────────────────────▼────────────────────────────┐</span><br/>
<span className="text-gray-600">│</span>                    <span className="text-purple-400 font-bold">webGpu Subsystem</span>                    <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>    <span className="text-gray-600">┌─────────────┐</span>                     <span className="text-gray-600">┌───────────┐</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>    <span className="text-gray-600">│</span> <span className="text-blue-400 font-bold">Commands</span>    <span className="text-gray-600">│</span><span className="text-gray-400">─────▶</span> <span className="text-cyan-400 font-bold">Queue List</span> <span className="text-gray-400">─────▶</span><span className="text-gray-600">│</span> <span className="text-fuchsia-400 font-bold">Pipelines</span> <span className="text-gray-600">│</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>    <span className="text-gray-600">└─────────────┘</span>                     <span className="text-gray-600">└─────┬─────┘</span>   <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">│</span>                                              <span className="text-gray-600">│</span>         <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└──────────────────────────────────────────────│─────────┘</span><br/>
                                               <span className="text-gray-600">▼</span> <span className="text-emerald-400 font-bold">Native Render API</span><br/>
<span className="text-gray-600">┌──────────────────────────────────────────────▼─────────┐</span><br/>
<span className="text-gray-600">│</span>                        <span className="text-pink-400 font-bold">NXRender</span>                        <span className="text-gray-600">│</span><br/>
<span className="text-gray-600">└────────────────────────────────────────────────────────┘</span>
                </pre>
              </div>
            </section>
          </div>

          <footer className="py-12 border-t border-white/5 text-center mt-auto">
            <div className="text-xs text-gray-500 font-mono flex items-center justify-center gap-2">
              <span>ZepraBrowser webGpu Subsystem</span>
              <span className="w-1 h-1 rounded-full bg-gray-600"></span>
              <span>&copy; 2026 KetiveeAI</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
