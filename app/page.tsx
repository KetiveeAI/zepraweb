"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, ChevronRight, ShieldCheck, Lock, Cpu, Brain, Code2, CheckCircle2, XCircle, Star, Github, Search, RefreshCw, X, Maximize, Minus, Play, Settings, Activity, Shield, Award, Medal, Crown, Gem } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScene } from '../components/3d/HeroScene';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Simple fade up for sections
      gsap.utils.toArray<HTMLElement>('.fade-up').forEach((el) => {
        gsap.fromTo(el, 
          { y: 30, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
            }
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#09090b] min-h-screen text-white font-sans selection:bg-purple-500/30 pt-24 overflow-x-hidden" ref={containerRef}>
      
      {/* Hero Section */}
      <section className="relative w-full max-w-[1400px] mx-auto px-6 lg:px-8 py-16 md:py-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
        
        {/* Background effects */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />
        
        {/* WebGL 3D Background */}
        <HeroScene />

        {/* Left Content */}
        <div className="flex-1 z-10 flex flex-col items-start fade-up">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/20">Pre-Release v0.1.0</span>
            <span className="text-sm text-zinc-400 font-medium flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
              100% independent. Built from Zero.
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[1.1]">
            A Browser.<br />Rebuilt from <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-500">Zero.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed">
            ZepraBrowser is a next-generation web browser engine built entirely from scratch — with a new rendering pipeline, capability-based security, and modern architecture for the future web.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16">
            <Link href="/download" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_30px_rgba(147,51,234,0.3)]">
              Download Pre-Release <Download size={18} />
            </Link>
            <Link href="#architecture" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all">
              Explore Architecture <ChevronRight size={18} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 text-sm font-medium text-zinc-300 border-t border-white/10 pt-8 w-full">
            <div className="flex items-center gap-2"><CheckCircle2 size={16} className="text-purple-400" /> 100% Independent<br/><span className="text-xs text-zinc-500 font-normal">No Chromium. No Legacy.</span></div>
            <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-green-400" /> Open Source<br/><span className="text-xs text-zinc-500 font-normal">Built in the open.</span></div>
            <div className="flex items-center gap-2"><Brain size={16} className="text-blue-400" /> Community First<br/><span className="text-xs text-zinc-500 font-normal">By developers, for developers.</span></div>
          </div>
        </div>

        {/* Right Content - Browser Window Mockup */}
        <div className="flex-1 w-full relative z-10 fade-up">
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_100px_rgba(147,51,234,0.2)] bg-[#0c0c0e]">
            {/* Browser Header */}
            <div className="h-10 border-b border-white/5 bg-black/40 flex items-center px-4 gap-4">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50" />
                <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50" />
              </div>
              
              <div className="flex-1 flex justify-center">
                <div className="flex items-center gap-2 px-3 py-1 bg-white/5 rounded-md border border-white/5 w-64">
                  <span className="text-xs text-zinc-500">Zepra New Tab</span>
                  <X size={12} className="text-zinc-500 ml-auto" />
                </div>
                <div className="flex items-center justify-center w-8 h-7 text-zinc-500 hover:text-white transition-colors cursor-pointer"><Maximize size={12} /></div>
              </div>
            </div>

            {/* Browser Toolbar */}
            <div className="h-12 border-b border-white/5 bg-[#121214] flex items-center px-4 gap-3">
              <div className="flex gap-2 text-zinc-500">
                <ChevronRight size={16} className="rotate-180" />
                <ChevronRight size={16} />
                <RefreshCw size={14} />
              </div>
              <div className="flex-1 h-7 bg-black/50 rounded-full border border-white/5 flex items-center px-3 gap-2">
                <Search size={12} className="text-zinc-500" />
                <span className="text-xs text-zinc-500">Search or enter address</span>
              </div>
              <div className="flex gap-3 text-zinc-500">
                <Star size={14} />
                <RefreshCw size={14} />
                <Settings size={14} />
              </div>
            </div>

            {/* Browser Content */}
            <div className="relative h-[calc(100%-88px)] bg-gradient-to-b from-[#0c0c0e] to-[#1a1025] overflow-hidden flex flex-col items-center justify-center">
              {/* Planet Background Mock */}
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.3),transparent_70%)] pointer-events-none" />
              <div className="absolute inset-x-0 bottom-[-20%] h-1/2 w-[150%] left-[-25%] rounded-[100%] border-t-[4px] border-blue-500/50 bg-black/50 shadow-[0_-20px_100px_rgba(59,130,246,0.4)] pointer-events-none" />
              
              {/* Central Logo */}
              <div className="flex items-center gap-3 z-10 mb-8 transform -translate-y-8">
                <Image src="/resources/icons/zepra.svg" alt="Zepra Logo" width={48} height={48} className="drop-shadow-[0_0_15px_rgba(147,51,234,0.5)]" />
                <span className="text-3xl font-bold tracking-tight text-white drop-shadow-md">Zepra<span className="text-blue-400">Browser</span></span>
              </div>

              {/* Central Search */}
              <div className="w-80 h-10 rounded-full bg-white/5 border border-white/10 backdrop-blur-md flex items-center px-4 gap-2 z-10 transform -translate-y-8">
                <Search size={14} className="text-zinc-400" />
                <span className="text-sm text-zinc-400">Search the web privately...</span>
                <div className="ml-auto w-6 h-6 rounded-full bg-white/10 flex items-center justify-center"><ChevronRight size={12} className="text-white" /></div>
              </div>

              {/* Engine Monitor Overlay Mock */}
              <div className="absolute right-4 top-4 w-48 rounded-xl bg-black/60 border border-white/10 backdrop-blur-md p-3 z-20">
                <div className="flex justify-between items-center mb-3">
                  <span className="text-[10px] font-semibold text-zinc-300 uppercase tracking-wider">Engine Monitor</span>
                  <X size={12} className="text-zinc-500" />
                </div>
                
                <div className="mb-3">
                  <div className="text-[10px] text-zinc-500 mb-1">Frame Time</div>
                  <div className="text-sm font-bold text-blue-400">8.2 <span className="text-[10px] text-blue-400/70">ms</span></div>
                  {/* Mock graph */}
                  <svg className="w-full h-6 mt-1" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0,10 L10,12 L20,8 L30,15 L40,5 L50,10 L60,14 L70,9 L80,11 L90,6 L100,10" fill="none" stroke="rgba(59,130,246,0.5)" strokeWidth="1.5" />
                  </svg>
                </div>

                <div className="mb-3">
                  <div className="text-[10px] text-zinc-500 mb-1">GPU Usage</div>
                  <div className="text-sm font-bold text-green-400">34 <span className="text-[10px] text-green-400/70">%</span></div>
                  <svg className="w-full h-6 mt-1" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0,15 L15,10 L30,12 L45,5 L60,8 L75,14 L90,7 L100,10" fill="none" stroke="rgba(74,222,128,0.5)" strokeWidth="1.5" />
                  </svg>
                </div>

                <div>
                  <div className="text-[10px] text-zinc-500 mb-1">Memory</div>
                  <div className="text-sm font-bold text-purple-400">412 <span className="text-[10px] text-purple-400/70">MB</span></div>
                  <svg className="w-full h-6 mt-1" viewBox="0 0 100 20" preserveAspectRatio="none">
                    <path d="M0,10 L20,10 L40,15 L60,5 L80,12 L100,10" fill="none" stroke="rgba(168,85,247,0.5)" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>

              {/* Bottom Quick Links Mock */}
              <div className="absolute bottom-6 inset-x-0 flex justify-center gap-4 z-10 px-4">
                {['AI Assistant', 'DevTools', 'Workspaces', 'Privacy', 'Settings'].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 text-[10px] text-zinc-300">
                    <div className="w-3 h-3 rounded-full bg-white/10" />
                    {item}
                  </div>
                ))}
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Engine Architecture Section */}
      <section id="architecture" className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="flex flex-col xl:flex-row gap-12">
          
          {/* Title Block */}
          <div className="xl:w-1/4">
            <span className="text-purple-500 font-bold text-xs uppercase tracking-widest mb-3 block">Engine Architecture</span>
            <h2 className="text-3xl font-bold mb-4">Engine Built<br/>From First Principles</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Every component in ZepraBrowser is designed with performance, security, and modularity as core principles.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="xl:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: "NXRender", desc: "Custom GPU-accelerated rendering pipeline for maximum performance.", icon: <Maximize className="text-blue-400 mb-4" size={24} /> },
              { title: "ZSecure", desc: "Capability-based security model for true process isolation.", icon: <ShieldCheck className="text-green-400 mb-4" size={24} /> },
              { title: "Multi-Process Core", desc: "Isolated, lightweight process architecture for stability and safety.", icon: <Activity className="text-purple-400 mb-4" size={24} /> },
              { title: "ZAI Layer", desc: "AI-native integration layer for smarter browsing workflows.", icon: <Brain className="text-pink-400 mb-4" size={24} /> },
              { title: "Rust & C++ Runtime", desc: "Performance-critical engine components written in modern systems languages.", icon: <Code2 className="text-orange-400 mb-4" size={24} /> }
            ].map((card, i) => (
              <div key={i} className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl hover:bg-white/[0.04] transition-colors group">
                <div className="group-hover:scale-110 transition-transform origin-left">{card.icon}</div>
                <h3 className="font-bold text-white mb-2">{card.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Performance Section */}
      <section id="engine" className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="flex flex-col lg:flex-row gap-12 items-end">
          <div className="lg:w-1/4">
            <span className="text-purple-500 font-bold text-xs uppercase tracking-widest mb-3 block">Performance By Design</span>
            <h2 className="text-3xl font-bold mb-4">Designed for<br/>Performance</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Zepra is engineered to be fast in every layer — from rendering to security.
            </p>
            <Link href="/benchmarks" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
              <Activity size={14} /> See Benchmarks
            </Link>
          </div>

          <div className="lg:w-3/4 flex flex-wrap justify-between gap-8 border-t border-white/10 pt-8 lg:border-t-0 lg:pt-0 lg:pl-12 lg:border-l">
            {[
              { val: "40%", label: "Lower Memory Overhead", color: "from-purple-400 to-purple-600" },
              { val: "120", suffix: "FPS", label: "Maximum UI Rendering", color: "from-blue-400 to-blue-600" },
              { val: "<10", suffix: "ms", label: "Interaction Latency", color: "from-green-400 to-green-600" },
              { val: "0", label: "Chromium Dependency", color: "from-zinc-300 to-zinc-500" },
              { val: "100%", label: "From Scratch Engine", color: "from-red-400 to-pink-600" }
            ].map((stat, i) => (
              <div key={i} className="flex-1 min-w-[120px]">
                <div className="flex items-baseline gap-1 mb-2">
                  <span className={`text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}>{stat.val}</span>
                  {stat.suffix && <span className={`text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r ${stat.color}`}>{stat.suffix}</span>}
                </div>
                <p className="text-xs text-zinc-400 leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <h2 className="text-3xl font-bold mb-4">Built Different.<br/>Because Legacy<br/>Holds Us Back.</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Most browsers carry years of legacy code. Zepra was designed with a clean slate and a vision for the next decade.
            </p>
          </div>
          
          <div className="lg:w-2/3 w-full relative">
            <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
              
              {/* Central glowing connection */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[100px] bg-gradient-to-r from-red-500/20 via-purple-500/20 to-blue-500/20 blur-2xl rounded-full" />
              
              {/* Lines Mockup */}
              <div className="absolute top-1/2 left-1/4 right-1/4 h-[2px] -translate-y-1/2 flex items-center justify-between pointer-events-none opacity-30">
                <svg width="100%" height="40" preserveAspectRatio="none" className="absolute left-0 w-1/2 translate-x-[-10%]"><path d="M0,20 C50,20 50,0 100,0 M0,20 C50,20 50,40 100,40 M0,20 L100,20" fill="none" stroke="#ef4444" strokeWidth="1"/></svg>
                <svg width="100%" height="40" preserveAspectRatio="none" className="absolute right-0 w-1/2 translate-x-[10%]"><path d="M0,0 C50,0 50,20 100,20 M0,40 C50,40 50,20 100,20 M0,20 L100,20" fill="none" stroke="#3b82f6" strokeWidth="1"/></svg>
              </div>

              {/* Traditional */}
              <div className="w-[45%] z-10">
                <h3 className="text-sm font-bold text-white mb-6 text-center">Traditional Browsers</h3>
                <div className="space-y-3">
                  {['Legacy Codebase', 'Monolithic Architecture', 'Weak Process Isolation', 'Heavy Memory Usage', 'Chromium Dependency'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-zinc-400 bg-black/40 px-3 py-2 rounded-lg border border-red-500/20">
                      <XCircle size={14} className="text-red-500 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Z Logo Center */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#1a1025] to-[#0c0c0e] border border-purple-500/30 flex items-center justify-center z-10 shadow-[0_0_30px_rgba(147,51,234,0.4)]">
                <Image src="/resources/icons/zepra.svg" alt="Z" width={24} height={24} />
              </div>

              {/* ZepraBrowser */}
              <div className="w-[45%] z-10">
                <div className="flex items-center justify-center gap-2 mb-6">
                  <Image src="/resources/icons/zepra.svg" alt="Z" width={16} height={16} />
                  <h3 className="text-sm font-bold text-white">Zepra<span className="text-blue-400">Browser</span></h3>
                </div>
                <div className="space-y-3">
                  {['Modern Codebase', 'Modular Architecture', 'Capability Security', 'Optimized Performance', 'Independent Engine'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-xs text-white bg-blue-900/10 px-3 py-2 rounded-lg border border-blue-500/20">
                      <CheckCircle2 size={14} className="text-blue-400 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Built for Developers */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/3">
            <span className="text-purple-500 font-bold text-xs uppercase tracking-widest mb-3 block">Developer Experience</span>
            <h2 className="text-3xl font-bold mb-4">Built for Developers</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-8">
              Powerful tools, extensible APIs, and a developer-first mindset.
            </p>
            
            <div className="space-y-4">
              {['Built-in DevTools', 'Extensible & Modular', 'Web Standards First', 'Open Source Since Day One'].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <CheckCircle2 size={12} className="text-purple-400" />
                  </div>
                  <span className="text-sm text-zinc-300 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-2/3 w-full">
             <div className="grid grid-cols-2 grid-rows-2 gap-4">
               {/* Terminal Mock */}
               <div className="col-span-1 row-span-2 bg-[#0c0c0e] rounded-xl border border-white/10 p-4 font-mono text-[10px] sm:text-xs">
                 <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-2">
                   <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                   <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                   <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                   <span className="text-zinc-500 ml-2">Terminal</span>
                 </div>
                 <div className="text-zinc-300">
                   <span className="text-green-400">$</span> zepra --version<br/>
                   <span className="text-blue-400 font-bold">ZepraBrowser 0.1.0-pre</span><br/>
                   Engine: <span className="text-purple-400">NXRender</span><br/>
                   Security: ZSecure<br/>
                   Platform: Linux x86_64<br/>
                   Commit: <span className="text-yellow-400">7f3a9c2</span><br/><br/>
                   <span className="text-green-400">$</span> <span className="animate-pulse">_</span>
                 </div>
               </div>

               {/* Performance Graph Mock */}
               <div className="col-span-1 row-span-1 bg-[#0c0c0e] rounded-xl border border-white/10 p-4">
                 <div className="flex items-center justify-between mb-2">
                   <div className="flex gap-4 text-[10px] font-semibold">
                     <span className="text-white flex items-center gap-1"><Activity size={10}/> Performance</span>
                     <span className="text-zinc-500">Memory</span>
                     <span className="text-zinc-500">Network</span>
                   </div>
                   <X size={12} className="text-zinc-500" />
                 </div>
                 <div className="mt-2">
                   <div className="text-[10px] text-zinc-500">Frame Time</div>
                   <div className="text-sm font-bold text-blue-400">8.2 ms</div>
                   <svg className="w-full h-8 mt-2" viewBox="0 0 100 20" preserveAspectRatio="none">
                     <path d="M0,15 L10,12 L20,18 L30,5 L40,10 L50,14 L60,8 L70,12 L80,6 L90,15 L100,10" fill="none" stroke="rgba(59,130,246,0.8)" strokeWidth="1.5" />
                   </svg>
                 </div>
               </div>

               {/* Code Editor Mock */}
               <div className="col-span-1 row-span-1 bg-[#0c0c0e] rounded-xl border border-white/10 p-4 font-mono text-[10px] overflow-hidden">
                 <div className="flex gap-4 border-b border-white/5 pb-2 mb-2 text-zinc-500">
                   <span className="text-white border-b border-white pb-2 -mb-2">inspector.rs</span>
                   <span>layout.rs</span>
                   <span>renderer.rs</span>
                 </div>
                 <div className="text-zinc-400">
                   <span className="text-zinc-600">31</span> <span className="text-purple-400">fn</span> render_frame(frame: <span className="text-blue-400">&mut</span> Frame) {'{'}<br/>
                   <span className="text-zinc-600">32</span> &nbsp;&nbsp;<span className="text-purple-400">let</span> start = now();<br/>
                   <span className="text-zinc-600">33</span> &nbsp;&nbsp;NXRender::begin(frame);<br/>
                   <span className="text-zinc-600">34</span> &nbsp;&nbsp;layout::calculate(frame);<br/>
                   <span className="text-zinc-600">35</span> &nbsp;&nbsp;style::resolve(frame);<br/>
                   <span className="text-zinc-600">36</span> &nbsp;&nbsp;paint::record(frame);<br/>
                   <span className="text-zinc-600">37</span> &nbsp;&nbsp;NXRender::end(frame);<br/>
                   <span className="text-zinc-600">38</span> &nbsp;&nbsp;<span className="text-purple-400">let</span> elapsed = start.elapsed();<br/>
                   <span className="text-zinc-600">39</span> {'}'}
                 </div>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Sponsorship Tiers Section */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="text-center mb-16 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[100px] bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-3xl rounded-full pointer-events-none" />
          <h2 className="text-3xl md:text-4xl font-bold mb-4 relative z-10">Support Zepra Browser</h2>
          <p className="text-zinc-400 text-lg relative z-10">Every contribution keeps an independent browser alive.</p>
        </div>

        <div className="flex flex-col lg:flex-row justify-center gap-6">
          {[
            { name: 'Platinum', icon: <Gem size={32} />, min: '100', color: '#E5E4E2', glow: true },
            { name: 'Gold', icon: <Crown size={32} />, min: '50', color: '#FFD700', glow: false },
            { name: 'Silver', icon: <Medal size={32} />, min: '10', color: '#C0C0C0', glow: false },
            { name: 'Bronze', icon: <Award size={32} />, min: '5', color: '#CD7F32', glow: false },
            { name: 'Copper', icon: <Shield size={32} />, min: '1', color: '#B87333', glow: false },
          ].map((tier, i) => (
            <div key={i} className={`flex flex-col bg-white/[0.02] border border-white/5 p-6 rounded-2xl w-full lg:w-[calc(20%-19.2px)] relative overflow-hidden group hover:-translate-y-1 transition-transform ${tier.glow ? 'shadow-[0_0_20px_rgba(229,228,226,0.15)] border-white/20 scale-105 lg:scale-110 z-10' : ''}`}>
              {tier.glow && <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/5 pointer-events-none" />}
              <div className="mb-4 drop-shadow-md flex items-center" style={{ color: tier.color }}>{tier.icon}</div>
              <h3 className="text-xl font-bold mb-2" style={{ color: tier.color }}>{tier.name}</h3>
              <p className="text-sm font-bold text-white mb-6 flex-grow">From ${tier.min},000</p>
              <Link href="/sponsor" className="text-xs font-bold py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10 text-center w-full mt-auto" style={{ color: tier.color }}>
                Become a {tier.name} Sponsor →
              </Link>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <p className="text-sm text-zinc-500">Already a sponsor? <a href="mailto:contact@zeprabrowser.com" className="text-zinc-300 hover:text-white underline underline-offset-4">Contact us to get listed.</a></p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden fade-up">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-purple-900/10 pointer-events-none" />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            The Future of Browsing is <span className="text-purple-400">Independent.</span>
          </h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto">
            ZepraBrowser is an open-source project. Join us in building a better web — together.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="https://github.com/KetiveeAI/zepra" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all">
              <Star size={18} /> Star on GitHub <span className="text-zinc-400 font-normal ml-2">2</span>
            </a>
            <Link href="/community" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_20px_rgba(147,51,234,0.3)]">
              <Github size={18} /> Join the Community <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>


    </div>
  );
}
