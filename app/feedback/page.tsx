"use client";

import React from 'react';
import { FeedbackForm } from '../../components/community/FeedbackForm';
import { MessageSquarePlus } from 'lucide-react';

export default function FeedbackPage() {
  return (
    <div className="min-h-screen pt-[120px] pb-24 px-6 flex flex-col items-center selection:bg-blue-500/30">
      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 lg:gap-16 items-start">
        
        {/* Left Informational Panel */}
        <div className="text-left space-y-6 lg:sticky lg:top-32">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/5 border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
             <MessageSquarePlus size={28} className="text-blue-500" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-2">
            Community Input
          </h1>
          <p className="text-lg text-zinc-400">
            ZepraBrowser is shaped by native systems engineers and early adopters. 
            Submit bug reports, architectural suggestions, or feedback.
          </p>

          <div className="pt-6 border-t border-white/10 space-y-4">
            <h3 className="text-white font-semibold flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              Current Priorities
            </h3>
            <ul className="text-sm text-zinc-400 space-y-3">
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">1</span>
                NXRender compositor pipeline optimizations for high-refresh inputs.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">2</span>
                JIT hidden-class speculation engine logic scaling.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">3</span>
                Capability-sandbox bypass bug bounties.
              </li>
            </ul>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="w-full">
          <FeedbackForm />
        </div>

      </div>
    </div>
  );
}
