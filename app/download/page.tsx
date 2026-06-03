import React from 'react';
import Link from 'next/link';
import { Download, Github, Heart } from 'lucide-react';

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-32 pb-24 px-6">
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[120px] pointer-events-none -z-10" />
        
        <div className="inline-flex items-center justify-center p-4 bg-purple-500/10 rounded-full mb-8 border border-purple-500/20 shadow-[0_0_30px_rgba(147,51,234,0.3)]">
          <Download size={48} className="text-purple-400" />
        </div>
        
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Download Zepra Browser</h1>
        <p className="text-xl text-zinc-300 mb-8 leading-relaxed font-medium">
          We are working hard to make Zepra available for everyone in the upcoming months.
        </p>
        
        <div className="glass-panel bg-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12 mb-12 text-left shadow-2xl backdrop-blur-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] pointer-events-none -mt-32 -mr-32" />
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
            Release Status
          </h2>
          <p className="text-zinc-400 mb-4 leading-relaxed">
            Due to the fact that we are working on Windows and Mac compatibility right now, releases take some time. 
            We are actively developing and optimizing the engine to ensure a smooth, secure, and fast experience across all platforms.
          </p>
          <p className="text-zinc-400 leading-relaxed font-semibold text-white/90">
            Please check back soon for the official release!
          </p>
        </div>
        
        <div className="border-t border-white/5 pt-16">
          <h2 className="text-3xl font-bold mb-6">Support the Project</h2>
          <p className="text-zinc-400 mb-10 max-w-2xl mx-auto">
            Building an independent browser from scratch is a massive undertaking. You can help us speed up development by contributing on GitHub or donating.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <a href="https://github.com/KetiveeAI/zepra" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-semibold transition-all hover:scale-105 w-full sm:w-auto">
              <Github size={20} /> Contribute on GitHub
            </a>
            <Link href="/donate" className="flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-semibold transition-all hover:scale-105 shadow-[0_0_20px_rgba(236,72,153,0.3)] w-full sm:w-auto">
              <Heart size={20} /> Donate to Project
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
