import React from 'react';
import { Layers, Shield, Cpu, Activity, Zap, Lock } from 'lucide-react';

export default function DevPage() {
  return (
    <div className="min-h-screen pt-12 pb-24 px-8 max-w-5xl mx-auto">
      <header className="mb-16">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">System Architecture</h1>
        <p className="text-xl text-zinc-400">Deep dive into the internals of the ZepraBrowser engine, memory models, and execution pipelines.</p>
      </header>

      <div className="space-y-16">
        {/* Core Engine Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20">
              <Cpu className="text-blue-500" size={24} />
            </div>
            <h2 className="text-3xl font-semibold">ZepraScript Runtime</h2>
          </div>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            Unlike traditional engines, ZepraScript is built with a multi-tier JIT compiler focusing heavily on predictable garbage collection and WebAssembly 2.0 interoperability from the ground up.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
                <Zap size={18} className="text-yellow-500" /> Multi-Tier JIT
              </h3>
              <p className="text-sm text-zinc-500">Baseline compiler handles parsing and execution, while the optimizing tier tracks hidden class transitions and hot paths.</p>
            </div>
            <div className="p-6 rounded-xl border border-white/10 bg-white/5">
              <h3 className="text-lg font-medium mb-2 flex items-center gap-2">
                <Activity size={18} className="text-green-500" /> Generational GC
              </h3>
              <p className="text-sm text-zinc-500">A high-performance compacting garbage collector that isolates young from old heap regions.</p>
            </div>
          </div>
        </section>

        <hr className="border-white/10" />

        {/* NXRender Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/20">
              <Layers className="text-purple-500" size={24} />
            </div>
            <h2 className="text-3xl font-semibold">NXRender Pipeline</h2>
          </div>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            NXRender bypasses traditional OS compositors for direct hardware acceleration. Built for NeolyxOS but portable, it tracks visual damage at the GPU level directly.
          </p>
          <div className="p-6 rounded-xl bg-purple-900/10 border border-purple-500/20">
            <h3 className="font-semibold text-purple-200 mb-3">Architectural Advantages:</h3>
            <ul className="list-disc list-inside space-y-2 text-zinc-400 text-sm">
              <li>Direct Framebuffer Access without compositing overhead</li>
              <li>Damage zone recalculation via highly parallelized compute shaders</li>
              <li>Zero-copy rasterization from DOM to GPU texture</li>
            </ul>
          </div>
        </section>

        <hr className="border-white/10" />

        {/* Security Section */}
        <section>
          <div className="flex items-center gap-4 mb-8">
            <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/20">
              <Shield className="text-red-500" size={24} />
            </div>
            <h2 className="text-3xl font-semibold">Capability Sandboxing</h2>
          </div>
          <p className="text-zinc-400 mb-6 leading-relaxed">
            Zepra enforces a capability-based security model. Processes receive absolute minimum privileges to interact with IPC brokers, ensuring total site-isolation.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: "Site Isolation", icon: <Lock size={16} />, desc: "Each domain origin runs explicitly in a segmented memory space." },
              { label: "IPC Routing", icon: <Zap size={16} />, desc: "Typed, heavily restricted message brokers for inter-process communication." },
              { label: "Pledge System", icon: <Shield size={16} />, desc: "Drivers and rendering sub-components drop privileges post-init." }
            ].map((feature, i) => (
              <div key={i} className="p-6 rounded-xl border border-white/10 bg-black">
                <h4 className="font-medium mb-2 flex items-center gap-2">{feature.icon} {feature.label}</h4>
                <p className="text-xs text-zinc-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
