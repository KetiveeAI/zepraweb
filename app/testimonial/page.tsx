"use client";

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, ChevronRight, ShieldCheck, Code2, CheckCircle2, CircleDashed, Star, Github, Globe, Maximize, Activity, Shield, Award, Medal, Crown, Gem, MessageSquarePlus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeroScene } from '@/components/3d/HeroScene';
import { ISSUES_URL, REPO_URL, VERSION } from '@/app/lib/release';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialPage() {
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
            <span className="px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 text-xs font-bold uppercase tracking-wider border border-purple-500/20">{VERSION}</span>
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
            Zepra is a web browser for Linux with its own HTML, CSS, JavaScript, drawing and network code. It is not built on Chromium, Firefox or WebKit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-16">
            <Link href="/download" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_30px_rgba(147,51,234,0.3)]">
              Get the beta <Download size={18} />
            </Link>
            <Link href="#architecture" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold transition-all">
              Explore Architecture <ChevronRight size={18} />
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8 text-sm font-medium text-zinc-300 border-t border-white/10 pt-8 w-full">
            <div className="flex items-start gap-2"><CheckCircle2 size={16} className="text-purple-400" /> <div>100% Independent<div className="text-xs text-zinc-400 font-normal">No Chromium inside.</div></div></div>
            <div className="flex items-start gap-2"><ShieldCheck size={16} className="text-green-400" /> <div>Open Source<div className="text-xs text-zinc-400 font-normal">Built in the open.</div></div></div>
            <div className="flex items-start gap-2"><MessageSquarePlus size={16} className="text-blue-400" /> <div>Testers wanted<div className="text-xs text-zinc-400 font-normal">Your reports set the order of work.</div></div></div>
          </div>
        </div>

        {/* Right Content: the browser itself */}
        <div className="flex-1 w-full relative z-10 fade-up">
          <Image
            src="/Ui/zepra-wikipedia.png"
            alt="Zepra Browser showing the Wikipedia article about web browsers"
            width={1440}
            height={900}
            priority
            sizes="(max-width: 1024px) 100vw, 660px"
            className="w-full h-auto rounded-2xl border border-white/10"
          />
        </div>
      </section>

      {/* Testers */}
      <section id="testers" className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold mb-4">From the people testing it</h2>
          <p className="text-zinc-300 leading-relaxed mb-4">
            This place is for testers&apos; own words. It is empty today: we only publish what a tester wrote, and only with their permission.
          </p>
          <p className="text-zinc-400 leading-relaxed mb-8">
            Testing runs alongside the release. Use Zepra for the sites you open every day, and tell us what was slow, wrong or good.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/feedback" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors">
              <MessageSquarePlus size={18} /> Tell us how it went
            </Link>
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 font-semibold hover:bg-white/10 transition-colors">
              <Github size={18} /> Report a problem
            </a>
          </div>
        </div>
      </section>

      {/* Engine Architecture Section */}
      <section id="architecture" className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <div className="flex flex-col xl:flex-row gap-12">
          
          {/* Title Block */}
          <div className="xl:w-1/4">
            <span className="text-purple-500 font-bold text-xs uppercase tracking-widest mb-3 block">Engine Architecture</span>
            <h2 className="text-3xl font-bold mb-4">Its own engine,<br/>part by part</h2>
            <p className="text-zinc-400 text-sm leading-relaxed">
              The parts that turn a web address into a page you can use.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="xl:w-3/4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              { title: "webCore", desc: "Reads HTML and CSS, lays out the page and gives scripts the DOM.", icon: <Globe className="text-green-400 mb-4" size={24} /> },
              { title: "ZepraScript", desc: "Runs JavaScript, with its own compiler, interpreter and memory collector.", icon: <Code2 className="text-orange-400 mb-4" size={24} /> },
              { title: "NXRender", desc: "Draws text, pictures and effects through OpenGL.", icon: <Maximize className="text-blue-400 mb-4" size={24} /> },
              { title: "NXNet", desc: "Fetches pages over HTTP and HTTPS and checks certificates.", icon: <ShieldCheck className="text-purple-400 mb-4" size={24} /> },
              { title: "Developer tools", desc: "Look at a page's elements, console and network requests.", icon: <Activity className="text-pink-400 mb-4" size={24} /> }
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
            <span className="text-purple-500 font-bold text-xs uppercase tracking-widest mb-3 block">Measured</span>
            <h2 className="text-3xl font-bold mb-4">What we measured</h2>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              Our own checks on a Release build, on 24 popular sites and the new tab page. The reports have every number, including the ones we missed.
            </p>
            <a href={`${REPO_URL}/tree/main/docs/test-reports`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-colors">
              <Activity size={14} /> Read the reports
            </a>
          </div>

          <div className="lg:w-3/4 flex flex-wrap justify-between gap-8 border-t border-white/10 pt-8 lg:border-t-0 lg:pt-0 lg:pl-12 lg:border-l">
            {[
              { val: "0", label: "Crashes in 75 page loads: 25 pages, three times each", color: "from-green-400 to-green-600" },
              { val: "160", suffix: "MB", label: "Memory with one new tab open", color: "from-purple-400 to-purple-600" },
              { val: "1,613", label: "Of our own tests pass, all that we run", color: "from-blue-400 to-blue-600" }
            ].map((stat: { val: string; suffix?: string; label: string; color: string }, i) => (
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

      {/* What to expect */}
      <section className="max-w-[1400px] mx-auto px-6 lg:px-8 py-24 border-t border-white/5 fade-up">
        <h2 className="text-3xl font-bold mb-4">What to expect from a first beta</h2>
        <p className="text-zinc-400 leading-relaxed mb-10 max-w-2xl">
          Keep another browser for banking, health and work accounts: Zepra does not keep sites apart in separate processes yet.
        </p>
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <h3 className="font-bold mb-4">Works today</h3>
            <ul className="space-y-3 text-zinc-300">
              {['Reading sites such as Wikipedia, GitHub, BBC News and Reddit', 'Tabs, history, bookmarks, downloads and find in page', 'Audio, video and picture-in-picture', 'Text in Hindi and other Indian scripts', 'Your tabs back after a crash'].map((item) => (
                <li key={item} className="flex items-start gap-3"><CheckCircle2 size={18} className="text-green-400 shrink-0 mt-0.5" /> {item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Not yet</h3>
            <ul className="space-y-3 text-zinc-300">
              {['Windows and macOS packages', 'Google Search, Stack Overflow and other sites that turn away browsers they do not know', 'Protected video, such as Netflix playback', 'Chrome extensions, sync and a password manager', 'WebAssembly, HTTP/2 and HTTP/3'].map((item) => (
                <li key={item} className="flex items-start gap-3"><CircleDashed size={18} className="text-zinc-500 shrink-0 mt-0.5" /> {item}</li>
              ))}
            </ul>
          </div>
        </div>
        <Link href="/docs/development-status" className="inline-block mt-10 text-zinc-300 underline underline-offset-4 hover:text-white">The full list</Link>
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
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all">
              <Star size={18} /> Star on GitHub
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
