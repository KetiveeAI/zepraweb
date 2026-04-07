import React from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function UnderstandPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-32 px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 text-white">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-8">
              Understanding Zepra&apos;s Architecture
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Most browsers today are built on the Chromium or WebKit engines. Zepra represents a completely independent path, built entirely from scratch with a custom rendering pipeline and JavaScript engine.
              </p>

              <h2 className="text-2xl font-semibold mt-10 mb-4">The ZepraScript Engine</h2>
              <p className="text-zinc-300 leading-relaxed">
                ZepraScript is our proprietary JS engine designed to prioritize security and determinism over raw historical benchmarks. By avoiding V8, we dramatically reduce the overhead and footprint usually associated with modern web browsers, tightly integrating it with the user environment.
              </p>

              <h2 className="text-2xl font-semibold mt-10 mb-4">NXRender Composite Pipeline</h2>
              <p className="text-zinc-300 leading-relaxed">
                We utilize the NXRender hardware-accelerated pipeline. This architecture talks almost directly to the GPU context for tiling and damage tracking, circumventing typical heavy OS composition layers and dropping rendering latency to sub-16ms whenever possible.
              </p>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
