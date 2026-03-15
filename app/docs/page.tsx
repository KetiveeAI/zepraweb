import React from 'react';
import Link from 'next/link';
import { 
  Book, Code, Terminal, FileText, Settings, ShieldAlert, Cpu, 
  MonitorPlay, Layers, Blocks, Wrench, Search, ExternalLink 
} from 'lucide-react';

export default function DocsPage() {
  const docCategories = [
    {
      title: "Developers & Debuggers",
      icon: <Wrench className="text-emerald-500" />,
      colorClass: "hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]",
      links: [
        { label: "Developer Tools", href: "/docs/devtools" },
        { label: "Developer Guide", href: "/docs/guide" },
        { label: "Development Status", href: "/docs/development-status" },
        { label: "Admin Tasks", href: "/docs/admin-task" },
        { label: "File Hierarchy", href: "/docs/filetree" },
        { label: "Global TODOs", href: "/docs/todo" },
      ]
    },
    {
      title: "Core & Architecture",
      icon: <Cpu className="text-blue-500" />,
      colorClass: "hover:border-blue-500/50 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]",
      links: [
        { label: "System Architecture", href: "/docs/architecture" },
        { label: "OS Interlayers", href: "/docs/system" },
        { label: "Core README", href: "/docs/zepra-core-readme" },
        { label: "ZepraScript Engine Docs", href: "/docs/zeprascript" },
      ]
    },
    {
      title: "Rendering & WebGL",
      icon: <MonitorPlay className="text-pink-500" />,
      colorClass: "hover:border-pink-500/50 hover:shadow-[0_0_30px_rgba(236,72,153,0.1)]",
      links: [
        { label: "NXRender Docs", href: "/docs/nxrender" },
        { label: "NXRender Dev", href: "/docs/nxrender-dev" },
        { label: "WebGL Implementation", href: "/docs/webgl" },
      ]
    },
    {
      title: "Engine Subsystems",
      icon: <Layers className="text-fuchsia-500" />,
      colorClass: "hover:border-fuchsia-500/50 hover:shadow-[0_0_30px_rgba(217,70,239,0.1)]",
      links: [
        { label: "Networking Stack", href: "/docs/networking" },
        { label: "Media Support", href: "/docs/media" },
        { label: "AI Engine", href: "/docs/ai-engine" },
        { label: "nxaudio Engine", href: "/docs/nxaudio" },
        { label: "webCore Subsystem", href: "/docs/webcore" },
        { label: "webGpu Accelerator", href: "/docs/webgpu" },
        { label: "zepraEngine Layout", href: "/docs/zepraengine" },
        { label: "Storage Handlers", href: "/docs/storage" },
        { label: "Sandbox & IPC tunnels", href: "/docs/sandbox" },
        { label: "Extensions Runtime", href: "/docs/extensions" },
        { label: "Platform OS Bridges", href: "/docs/platform" },
      ]
    },
    {
      title: "API & Integrations",
      icon: <Blocks className="text-purple-500" />,
      colorClass: "hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(168,85,247,0.1)]",
      links: [
        { label: "Web API Support", href: "/docs/api-support" },
        { label: "Blocked APIs (Design)", href: "/docs/api-blocked-by-design" },
        { label: "Configuration Specs", href: "/docs/configuration-system" },
        { label: "ZepraWeb App Layer", href: "/docs/zepra-web" },
        { label: "WebView API", href: "/docs/zepra-web-view" },
        { label: "Search Integrations", href: "/docs/search-engine-integration" },
        { label: "AI Processing Bridges", href: "/docs/ai" },
      ]
    },
    {
      title: "Security & Policy",
      icon: <ShieldAlert className="text-amber-500" />,
      colorClass: "hover:border-amber-500/50 hover:shadow-[0_0_30px_rgba(245,158,11,0.1)]",
      links: [
        { label: "Security Model", href: "/docs/security" },
        { label: "TLS/SSL Encryption", href: "/docs/tls-ssl-documentation" },
        { label: "Web API Privacy Policy", href: "/docs/zepra-web-api-policy" },
        { label: "Ketivee OSS License", href: "/docs/ketivee-public-license" },
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-12 pb-32 px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none" />

      <header className="mb-20 text-center relative z-10 pt-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-blue-400 backdrop-blur-md">
            <Book size={16} /> Welcome to the Developer Hub
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-sm font-medium text-emerald-400 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            v0.01 Alpha
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-white/40">
          Zepra Ecosystem
        </h1>
        <p className="text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light">
          Comprehensive documentation for the ZepraBrowser architecture, rendering engine, JavaScript core, and NeolyxOS integration.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
           <Link 
             href="/docs/guide" 
             className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-blue-500 text-white font-semibold rounded-2xl hover:opacity-90 transition-opacity shadow-[0_0_40px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2"
           >
             Get Started <ExternalLink size={18} />
           </Link>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
        {docCategories.map((cat, idx) => (
          <div key={idx} className={`p-8 rounded-3xl bg-white/[0.02] border border-white/10 backdrop-blur-xl transition-all duration-300 flex flex-col h-full ${cat.colorClass}`}>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3 text-white">
              {cat.icon}
              {cat.title}
            </h2>
            <div className="space-y-3 flex-grow">
              {cat.links.map((link, j) => {
                return (
                  <Link 
                    key={j}
                    href={link.href} 
                    className="group flex flex-col py-2 transition-all hover:translate-x-1"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-zinc-700 group-hover:bg-white/50 transition-colors" />
                      <span className="text-sm font-medium text-zinc-400 group-hover:text-white transition-colors">
                        {link.label}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-24 p-10 rounded-3xl border border-blue-500/20 glass-panel bg-gradient-to-br from-blue-900/20 to-transparent text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(59,130,246,0.1),transparent)]" />
        <div className="relative z-10">
          <Terminal size={48} className="mx-auto text-blue-400 mb-6" />
          <h3 className="text-3xl font-bold text-white mb-4">Core Principles and Setup</h3>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
            Ensure you have read the architecture specifications before submitting patches via GitHub. We strictly follow a capability-driven memory model.
          </p>
          <Link 
            href="/docs/guide" 
            className="inline-flex items-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white font-semibold rounded-xl transition-all hover:scale-105"
          >
            Read the Developer Setup Guide
          </Link>
        </div>
      </div>
    </div>
  );
}
