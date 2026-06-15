"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Calendar, Github, ExternalLink } from 'lucide-react';

export default function BlogPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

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
                <Calendar size={16} /> June 15, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium">
                Roadmap
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Zepra Browser: Preparing for Beta Release in Upcoming Months
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                The momentum behind Zepra has been absolutely incredible. Following our successful push to support Windows and macOS natively, we are now shifting our entire focus toward stability and preparing for the highly anticipated Beta Release.
              </p>
              
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                What does Beta mean for Zepra? Up until now, the Alpha builds have been tightly controlled experiments for testing the raw performance of ZepraScript and our custom rendering engine. As we approach Beta, we are locking down core API surfaces, implementing massive security sandboxing, and heavily refining the daily user experience so it can be reliably used as a daily driver.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Over the upcoming months, you'll see a series of targeted updates addressing edge-case DOM rendering anomalies, adding vast improvements to network request handling, and bringing deep OS-level integration. Thank you to all the sponsors and contributors who make this independent vision a reality. Stay tuned—the Beta is almost here.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="https://github.com/KetiveeAI/zepra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  <Github size={18} /> Review the Source
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden mb-12">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={16} /> June 1, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-medium">
                Milestone
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Zepra Now Supports Windows and macOS!
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                We successfully added support for Windows and macOS in Zepra! We have been working incredibly hard behind the scenes to expand OS compatibility, and soon the browser will be available for everyone to experience on desktop platforms.
              </p>
              
              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Talking about Android and iOS, bringing a full custom browser engine to mobile takes quite a bit of time due to platform restrictions and different rendering paradigms. However, it remains on our long-term vision. For now, we are fully focused on stabilizing the desktop experience.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="https://github.com/KetiveeAI/zepra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  <Github size={18} /> Review the Source
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden mb-12">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={16} /> April 8, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium">
                Update
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              Advancing the Zepra Rendering System & UI Customization
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                We've recently improved our tab management system and are moving rapidly on the Zepra rendering engine. A core focus has been resolving complex flexbox layout issues. To offer maximum flexibility, we have shifted away from a hard-coded layout, transitioning the browser&apos;s interface to dynamically generated HTML.
              </p>

              <div 
                className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black cursor-pointer group"
                onClick={() => setSelectedImage("/blogs/laouut_test.png")}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                <Image
                  src="/blogs/laouut_test.png"
                  alt="Zepra Browser Layout Engine Tests"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain"
                />
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                This architectural shift allowed us to introduce an HTML file-based UI customization system. You now have the power to customize the browser&apos;s interface exactly as you want it. While we are still in the alpha stage of the new rendering stack, the visual results are already quite robust.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-10">
                <div 
                  className="rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black cursor-pointer group"
                  onClick={() => setSelectedImage("/blogs/example.com_loaded.png")}
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                  <Image
                    src="/blogs/example.com_loaded.png"
                    alt="Page Rendering Example"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
                <div 
                  className="rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black cursor-pointer group"
                  onClick={() => setSelectedImage("/blogs/color_tyest.png")}
                >
                  <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                  <Image
                    src="/blogs/color_tyest.png"
                    alt="Color and Rendering Output Tests"
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    className="object-cover"
                  />
                </div>
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Moving forward, our immediate goals are expanding feature support and ensuring the strictest possible security boundaries. We've chosen a heavily customized path by writing the engine from the ground up, but the resulting independence and performance makes Zepra stand out. We're incredibly excited to share our progress with you!
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <a
                  href="https://github.com/KetiveeAI/zepra"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-xl hover:bg-zinc-200 transition-colors"
                >
                  <Github size={18} /> Review the Source
                </a>
              </div>
            </div>
          </div>
        </article>

        <article className="glass-panel rounded-3xl border border-white/10 bg-white/5 p-8 md:p-12 relative overflow-hidden mb-12">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10">
            <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
              <span className="flex items-center gap-2">
                <Calendar size={16} /> April 4, 2026
              </span>
              <span className="px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-medium">
                Benchmark
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-8">
              ZepraScript: A Custom JS Engine Built from Scratch
            </h1>

            <div className="prose prose-invert prose-zinc max-w-none">
              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                We built a JavaScript engine entirely from scratch. No V8. No SpiderMonkey. Just pure C++ engineering to power the web.
              </p>

              <div className="bg-black/50 border border-white/10 rounded-xl p-8 font-mono text-sm shadow-inner my-10 max-w-2xl">
                <p className="mb-4 text-white font-semibold">Today's Data Processing Benchmarks:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 43B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">39&mu;s</span> &middot; Total: 131&mu;s</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 112B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">10&mu;s</span> &middot; Total: 21&mu;s</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 177B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">11&mu;s</span> &middot; Total: 21&mu;s</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 475B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">18&mu;s</span> &middot; Total: 28&mu;s</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 1906B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">53&mu;s</span> &middot; Total: 67&mu;s</span>
                  </div>
                  <div className="bg-white/5 p-4 rounded-lg flex flex-col gap-1 border border-white/5">
                    <span className="text-emerald-400 font-bold text-lg">[JS] 2716B</span>
                    <span className="text-zinc-400">Parse: <span className="text-white">66&mu;s</span> &middot; Total: 78&mu;s</span>
                  </div>
                </div>
              </div>

              <div 
                className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[3/4] max-w-[400px] bg-black cursor-pointer group"
                onClick={() => setSelectedImage("/blogs/zeprascripttest.png")}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                <Image
                  src="/blogs/zeprascripttest.png"
                  alt="ZepraScript Performance Teaser"
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className="object-cover"
                />
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                This is <strong>ZepraScript</strong> — operating inside Zepra Browser, India's first browser built from zero. We are proving that an independent, hyper-optimized JavaScript engine can match the speed and modern feel of legacy tech stacks.
              </p>
            </div>
          </div>
        </article>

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

              <div 
                className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black cursor-pointer group"
                onClick={() => setSelectedImage("/Ui/21/03/2026.png")}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                <Image
                  src="/Ui/21/03/2026.png"
                  alt="Zepra Browser UI Preview - March 21"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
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

              <div 
                className="my-10 rounded-xl overflow-hidden border border-white/10 shadow-2xl relative aspect-[16/10] bg-black cursor-pointer group"
                onClick={() => setSelectedImage("/Ui/Screenshot from 2026-03-14 17-18-36.png")}
              >
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors z-10 pointer-events-none" />
                <Image
                  src="/Ui/Screenshot from 2026-03-14 17-18-36.png"
                  alt="Zepra Browser UI Preview"
                  fill
                  sizes="(max-width: 768px) 100vw, 800px"
                  className="object-contain"
                />
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                The journey of Zepra started back in 2023. At the time, development had to be paused due to financial issues and our team's personal health struggles. But the vision never faded. We picked the project back up in 2024, focusing initially on laying down the architectural structure. We realized that our operating system needed a dedicated JavaScript engine, and we didn't want to rely on V8—it's notoriously resource-hungry. We needed to control our own ecosystem to ensure our OS runs smoothly and, most importantly, to guarantee that user data remains completely secure without any privacy compromises.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                In December 2025, we fully reopened the project. During a highly productive 15-day sprint, we wrote a massive amount of code, building out the foundational structures for ZepraScript and the basic UI that you see in the screenshots today. Unfortunately, development had to pause once again as our team members dealt with severe back pain and spinal cord issues.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Now, in March, we are back at it with full force. Despite ongoing health challenges, we recently pushed a massive first commit of 35,000 lines of code—the culmination of a month's worth of local development. This week alone, following intense 16 to 18-hour daily work sessions, ZepraScript has finally crossed the 200,000 lines of code milestone. The engine is rapidly stabilizing, and over the next few weeks, we are actively working to make it ready for all of your devices.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-6">
                Zepra was built to be a fast, independent browser engine. By publishing the codebase, we want to give developers a clear and transparent view into how it runs under the hood. It’s easy to look at a browser and take it for granted, but under the surface, it’s one of the most complex pieces of software you can build. We know there will be bugs, missing features, and edge cases we haven't even thought of yet. But that's exactly why we're building this in the open.
              </p>

              <p className="text-lg text-zinc-300 leading-relaxed mb-10">
                Let's build Zepra together. Thanks for reading, and we are incredibly excited to see you on our GitHub. Let's build a new web!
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

              </div>
            </div>
          </div>
        </article>
      </div>

      {/* Fullscreen Image Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 cursor-zoom-out backdrop-blur-sm transition-opacity"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative w-full max-w-7xl h-full max-h-[90vh]">
            <Image
              src={selectedImage}
              alt="Fullscreen view"
              fill
              className="object-contain"
            />
          </div>
          <button 
            className="absolute top-6 right-6 text-white p-3 hover:bg-white/10 rounded-full transition-colors flex items-center justify-center bg-black/50 border border-white/10"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      )}
    </div>
  );
}
