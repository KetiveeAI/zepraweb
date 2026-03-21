"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Github, ExternalLink } from 'lucide-react';

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-black pt-24 pb-32 px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden mb-12">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={16} /> March 21, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium">
                Update
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Previewing the New Zepra UI
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Today, we spent time building and refining the new user interface for Zepra. We focused on a sleek, minimalist aesthetic with glassmorphism touches and subtle glows that reflect our modern design principles.
              </p>

              <div className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black">
                <Image
                  src="/Ui/21/03/2026.png"
                  alt="Zepra Browser UI Preview - March 21"
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                We are actively iterating on this design, ensuring it feels highly responsive, fast, and secure—true to the engineering ethos of NeolyxOS and the Zepra Engine stack. Stay tuned for more visual updates as the engine stabilizes.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Building a custom browser engine from scratch is a massive undertaking. We need the community's support to help make this vision a reality. If you want to contribute to the next generation of the web, please consider submitting code, reporting issues, or simply starring our repository!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="https://github.com/KetiveeAI/zepra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  <Github size={18} /> Support on GitHub
                </a>
                <a
                  href="https://zepra.ketivee.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold rounded-xl transition-colors"
                >
                  Visit Website <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={16} /> March 14, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium">
                Release
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Zepra Browser Source Code is Now Public
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Today, we are opening the source code of the Zepra browser engine. You can now access the full repository on GitHub at <a href="https://github.com/KetiveeAI/zepra" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">KetiveeAI/zepra</a> and visit our official website at <a href="https://zepra.ketivee.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">zepra.ketivee.com</a>.
              </p>

              <div className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black">
                <Image
                  src="/Ui/Screenshot from 2026-03-14 17-18-36.png"
                  alt="Zepra Browser UI Preview"
                  fill
                  className="object-contain"
                />
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                The journey of Zepra started back in 2023. At the time, development had to be paused due to financial issues and my own personal health struggles. But the vision never faded. We picked the project back up in 2024, focusing initially on laying down the architectural structure. We realized that our operating system needed a dedicated JavaScript engine, and we didn't want to rely on V8—it's notoriously resource-hungry. We needed to control our own ecosystem to ensure our OS runs smoothly and, most importantly, to guarantee that user data remains completely secure without any privacy compromises.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                In December 2025, I fully reopened the project. During a highly productive 15-day sprint, we wrote a massive amount of code, building out the foundational structures for ZepraScript and the basic UI that you see in the screenshots today. Unfortunately, development had to pause once again as I dealt with severe back pain and spinal cord issues.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Now, in March, we are back at it with full force. Despite ongoing health challenges, I recently pushed a massive first commit of 35,000 lines of code—the culmination of a month's worth of local development. This week alone, following intense 16 to 18-hour daily work sessions, ZepraScript has finally crossed the 200,000 lines of code milestone. The engine is rapidly stabilizing, and over the next few weeks, we are actively working to make it ready for all of your devices.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Zepra was built to be a fast, independent browser engine. By publishing the codebase, we want to give developers a clear and transparent view into how it runs under the hood. It’s easy to look at a browser and take it for granted, but under the surface, it’s one of the most complex pieces of software you can build. We know there will be bugs, missing features, and edge cases we haven't even thought of yet. But that's exactly why we're building this in the open.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Let's build Zepra together. Thanks for reading, and I am incredibly excited to see you on my GitHub. Let's build a new web!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="https://github.com/KetiveeAI/zepra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  <Github size={18} /> View Source Code
                </a>
                <a
                  href="https://zepra.ketivee.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold rounded-xl transition-colors"
                >
                  Visit zepra.ketivee.com <ExternalLink size={18} />
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
