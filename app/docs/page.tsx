import React from 'react';
import Link from 'next/link';
import { Book, Code, Terminal, FileText, Settings, ShieldAlert, Cpu } from 'lucide-react';

export default function DocsPage() {
  const docCategories = [
    {
      title: "Engine Subsystems",
      icon: <Cpu className="text-blue-500" />,
      links: [
        { label: "ZepraScript Engine Overview", href: "#", active: true },
        { label: "NXRender GPU Arch", href: "#", active: true },
        { label: "Memory Model & GC", href: "#" },
      ]
    },
    {
      title: "Developer Tools",
      icon: <Terminal className="text-purple-500" />,
      links: [
        { label: "Remote Inspection Protocol", href: "#", active: true },
        { label: "Performance Profiling", href: "#" },
        { label: "Debugging WebGL", href: "#" },
      ]
    },
    {
      title: "System & Internal",
      icon: <Settings className="text-zinc-400" />,
      links: [
        { label: "Configuration System", href: "#" },
        { label: "Capability Handlers", href: "#" },
        { label: "System Policies", href: "#" },
      ]
    },
    {
      title: "Security",
      icon: <ShieldAlert className="text-red-500" />,
      links: [
        { label: "Site Isolation Model", href: "#" },
        { label: "TLS/SSL Implementation", href: "#" },
        { label: "Blocked APIs by Design", href: "#", active: true },
      ]
    }
  ];

  return (
    <div className="min-h-screen pt-12 pb-24 px-8 max-w-6xl mx-auto">
      <header className="mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-sm font-medium text-blue-400 mb-6">
          <Book size={16} /> Developer Hub
        </div>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">Documentation</h1>
        <p className="text-xl text-zinc-400 max-w-2xl">
          Complete API references, building guides, and architecture specifications for the Zepra ecosystem.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {docCategories.map((cat, idx) => (
          <div key={idx} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
            <h2 className="text-2xl font-semibold mb-6 flex items-center gap-3">
              {cat.icon}
              {cat.title}
            </h2>
            <ul className="space-y-4">
              {cat.links.map((link, j) => (
                <li key={j}>
                  <Link 
                    href={link.href} 
                    className={`flex items-center gap-2 transition-colors ${link.active ? 'text-white hover:text-blue-400' : 'text-zinc-500 hover:text-zinc-300'}`}
                  >
                    <FileText size={16} className={link.active ? 'text-blue-400' : 'text-zinc-600'} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16 p-8 rounded-2xl bg-blue-900/10 border border-blue-500/20 text-center">
        <Code size={48} className="mx-auto text-blue-400 mb-4" />
        <h3 className="text-2xl font-semibold text-white mb-2">Want to Contribute?</h3>
        <p className="text-zinc-400 max-w-lg mx-auto mb-6">
          We welcome contributions to both code and documentation. Read the contributing guide to learn about our CLA and coding standards.
        </p>
        <Link href="https://github.com" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors">
          View Repository
        </Link>
      </div>
    </div>
  );
}
