"use client";

import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScene } from '../components/3d/HeroScene';
import { SubscribeForm } from '../components/community/SubscribeForm';
import { ChevronLeft, ChevronRight, RotateCw, Puzzle, MoreVertical, Settings, User as UserIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const donationRef = useRef<HTMLDivElement>(null);
  const featureRef = useRef<HTMLDivElement>(null);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function fetchSession() {
      try {
        const res = await fetch('/api/auth/me');
        const data = await res.json();
        setUser(data.user || null);
      } catch (err) {
        // gracefully fail
      }
    }
    fetchSession();
    // Hero Animations
    const ctx = gsap.context(() => {
      gsap.fromTo(".hero-element", 
        { y: 50, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "expo.out" }
      );

      gsap.fromTo(".hero-desc",
        { opacity: 0, filter: "blur(10px)" },
        { opacity: 1, filter: "blur(0px)", duration: 2, delay: 0.4, ease: "power2.out" }
      );

      gsap.fromTo(".screenshot-element",
        { y: 100, opacity: 0, scale: 0.95, rotationX: 10 },
        { y: 0, opacity: 1, scale: 1, rotationX: 0, duration: 1.5, delay: 0.5, ease: "expo.out" }
      );
      
      gsap.fromTo(".search-bar-mock",
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 1, ease: "elastic.out(1, 0.5)" }
      );

      // Scroll Animations
      gsap.fromTo(donationRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1.2, ease: "expo.out",
          scrollTrigger: {
            trigger: donationRef.current,
            start: "top 80%",
          }
        }
      );

      gsap.fromTo(".feature-card",
        { y: 50, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "expo.out",
          scrollTrigger: {
            trigger: featureRef.current,
            start: "top 80%",
          }
        }
      );

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex flex-col min-h-screen" ref={heroRef}>
      {/* Hero Section */}
      <section className="relative w-full min-h-[95vh] flex items-center justify-center overflow-hidden py-16 md:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-black to-purple-900/10" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[length:24px_24px]" />
        
        <HeroScene />
        
        <div className="z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center">
          <div className="hero-element inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-400 mb-8 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Open Source Pre-Release
          </div>
          <h1 className="hero-element text-5xl md:text-8xl font-bold tracking-tighter mb-6 text-white drop-shadow-lg">
            The Next-Gen <br /> Web Browser
          </h1>
          <p className="hero-desc text-lg md:text-xl text-zinc-300 max-w-2xl mx-auto mb-8 leading-relaxed font-medium drop-shadow-md">
            A from-scratch web engine. Built for raw performance, complete capability-based security, and uncompromised graphics via NXRender.
          </p>

          <Link href="/blog" className="hero-element group relative inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-gradient-to-r from-blue-900/40 to-purple-900/40 border border-white/10 mb-10 overflow-hidden transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(37,99,235,0.2)]">
            <div className="absolute inset-0 bg-white/5 group-hover:bg-transparent transition-colors" />
            <div className="relative flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-500/20 text-blue-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line></svg>
              </span>
              <div className="text-left">
                <p className="text-sm font-semibold text-white">Zepra is now Open Source</p>
                <p className="text-xs text-zinc-400">Read the launch story →</p>
              </div>
            </div>
          </Link>
          
          <div className="hero-element flex flex-col sm:flex-row gap-4 items-center mt-2">
            <Link href="/docs" className="px-8 py-3.5 bg-white text-black font-semibold rounded-full hover:bg-zinc-200 transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Get Started
            </Link>
            <Link 
               href="https://github.com/KetiveeAI/zepra"
               target="_blank"
               className="px-8 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full backdrop-blur-md transition-all hover:scale-105"
            >
              View Source
            </Link>
          </div>

          {/* Screenshot Preview with Animated Ketivee Search integration */}
          <div className="screenshot-element mt-16 relative w-full max-w-5xl mx-auto rounded-xl border border-white/10 shadow-[0_0_80px_rgba(37,99,235,0.2)] aspect-[4/3] md:aspect-[16/10] overflow-hidden bg-gradient-to-br from-[#1e1b2e] via-[#2d223c] to-[#452844] flex flex-col group transition-transform duration-1000 origin-top hover:scale-[1.02]">
            
            {/* Internal Browser Toolbar Mock */}
            <div className="flex items-center gap-2 md:gap-4 px-2 md:px-4 py-2 md:py-3 bg-black/20 backdrop-blur-md border-b border-white/5 z-20 overflow-hidden">
              
              {/* Back/Forward/Reload */}
              <div className="flex items-center gap-1 text-zinc-400">
                <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"><ChevronLeft size={16} /></div>
                <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors opacity-50"><ChevronRight size={16} /></div>
                <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"><RotateCw size={14} /></div>
              </div>

              {/* Address Bar */}
              <div className="flex-1 max-w-2xl mx-auto flex items-center gap-3 px-4 py-1.5 bg-black/30 rounded-full border border-white/5 group-hover:bg-black/40 transition-colors shadow-inner cursor-text group/url">
                <span className="text-zinc-500 text-xs text-center w-full group-hover/url:text-zinc-300 transition-colors">Search with Zepra or enter your web destination</span>
              </div>

              {/* Extensions / Menu / Profile */}
              <div className="flex items-center gap-1 text-zinc-400">
                <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"><Puzzle size={16} /></div>
                <Link href="/settings" className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors text-zinc-400 hover:text-white">
                  <Settings size={16} />
                </Link>
                {user && (
                  <Link href="/community" className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors text-zinc-400 hover:text-white">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-[10px] text-white font-bold shadow-inner">
                      {user.avatar}
                    </div>
                  </Link>
                )}
                <div className="w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center cursor-pointer transition-colors"><MoreVertical size={16} /></div>
              </div>
            </div>

              {/* Main Canvas Area */}
              <div className="flex-1 relative flex flex-col items-center justify-center pointer-events-none">
                {/* Background Noise/Glow */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:16px_16px]"></div>
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#120a1c] to-transparent pointer-events-none"></div>

                <div className="z-20 flex flex-col items-center gap-8 -mt-20 transform transition-transform duration-700 group-hover:-translate-y-2">
                  <Image 
                    src="/resources/icons/zepra.svg" 
                    alt="Zepra Logo" 
                    width={96} 
                    height={96} 
                    className="w-24 h-auto opacity-90 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)] animate-[bounce_4s_infinite]"
                  />
                  
                  {/* Fake Central Search Bar */}
                  <div className="search-bar-mock w-[90%] max-w-[500px] h-12 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl flex items-center px-4 sm:px-6 shadow-2xl relative overflow-hidden pointer-events-auto cursor-text hover:bg-white/10 transition-colors group/input mx-auto">
                    <span className="text-sm text-zinc-300 truncate">Search the web or enter a URL...</span>
                    <div className="absolute inset-0 border border-transparent group-hover/input:border-white/20 rounded-full transition-colors" />
                  </div>
                </div>

                {/* Bottom Blur Overlay for the fake screenshot look */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-30 pointer-events-none"></div>
              </div>
          </div>
        </div>
      </section>

      {/* Donation Section */}
      <section id="donate" className="py-24 px-8 bg-black relative" ref={donationRef}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent"></div>
        <div className="max-w-6xl mx-auto">
          <div className="relative rounded-3xl overflow-hidden glass-panel border border-white/10 bg-gradient-to-b from-blue-900/10 to-transparent p-1 md:p-12">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12 text-center md:text-left p-8">
              <div className="flex-1">
                <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-white">
                  Join the Zepra Community
                </h2>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full text-xs font-medium text-zinc-300 mb-6 border border-white/5">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  Supported by Ketivee AI
                </div>
                <p className="text-lg text-zinc-400 mb-8 max-w-xl">
                  ZepraBrowser is a massive, independent undertaking. By joining our network, you’ll get early access to builds, development logs from the Ketivee team, and help us test the future of the web.
                </p>
                
                <SubscribeForm />

                <div className="mt-8 flex gap-6 text-sm text-zinc-500">
                  <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-blue-500"></div> No spam</span>
                  <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-purple-500"></div> Direct updates</span>
                  <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-green-500"></div> Open Source</span>
                </div>
              </div>
              <div className="w-full md:w-1/3 flex justify-center">
                <div className="relative w-64 h-64 rounded-full bg-gradient-to-tr from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]">
                  <div className="absolute w-48 h-48 rounded-full border-t border-blue-500/50 animate-[spin_10s_linear_infinite]"></div>
                  <div className="absolute w-56 h-56 rounded-full border-b border-purple-500/50 animate-[spin_15s_linear_infinite_reverse]"></div>
                  <span className="text-6xl" role="img" aria-label="Globe">🌍</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Embedded Donation Section */}
      <section className="py-24 px-8 border-t border-white/5 relative bg-[#09090b]">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.05),transparent_50%)]"></div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-white">
            Support the Future of the Web
          </h2>
          <p className="text-lg text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            Building a brand new, independent browser engine takes thousands of hours of rigorous systems engineering. If you believe in a faster, more secure web not controlled by massive corporations, consider supporting our development.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link 
              href="/donate" 
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white bg-blue-600 rounded-full overflow-hidden transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto shadow-[0_0_40px_rgba(37,99,235,0.3)]"
            >
              <span className="absolute w-0 h-0 transition-all duration-500 ease-out bg-white rounded-full group-hover:w-56 group-hover:h-56 opacity-10"></span>
              <span className="relative flex items-center gap-2">
                Make a Donation <span className="text-lg leading-none">❤️</span>
              </span>
            </Link>
            
            <a 
              href="https://github.com/KetiveeAI/zepra" 
              target="_blank" 
              rel="noopener noreferrer"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold rounded-full transition-colors w-full sm:w-auto"
            >
               Sponsor on GitHub
            </a>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-16 md:py-24 px-4 md:px-8 max-w-7xl mx-auto" ref={featureRef}>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-center mb-16 text-white">
          Architectural Purity
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {[
            { title: "ZepraScript Engine", desc: "A lightning-fast, standards-compliant JavaScript engine built exclusively for the web. Features a multi-tier JIT compiler with advanced hidden class optimization and sweeping garbage collection." },
            { title: "NXRender Pipeline", desc: "Hardware-accelerated rendering bypassing OS composition. Direct GPU damage tracking for unmatched frame rates and minimal latency." },
            { title: "Capability Sandboxing", desc: "Site isolation at the process level. Completely restrictive capability-based security model ensuring modern web safety." },
            { title: "Independent Stack", desc: "Zero reliance on Chromium, WebKit, or Gecko. A completely independent implementation of web standards for a truly diverse web." },
            { title: "Native Performance", desc: "Written in C/C++ with deep kernel integration on NeolyxOS, extracting the absolute maximum performance from your hardware." },
            { title: "Privacy First", desc: "No telemetry, no tracking. ZepraBrowser respects user privacy at the architectural level, preventing fingerprinting by design." }
          ].map((feature, i) => (
            <div key={i} className="feature-card p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:-translate-y-1 transition-all">
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-zinc-300 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
