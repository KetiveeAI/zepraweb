import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Github, Heart } from 'lucide-react';
import { DownloadStatus } from '@/components/launch/DownloadStatus';
import { ISSUES_URL, REPO_URL, VERSION } from '@/app/lib/release';

export const metadata: Metadata = {
  title: `Download Zepra Browser ${VERSION} for Linux`,
  description: 'Get the Zepra Browser beta for Ubuntu, Debian and other 64-bit Linux systems, and see how to install it.',
};

const Command = ({ children }: { children: string }) => (
  <pre className="mt-3 overflow-x-auto rounded-xl border border-white/10 bg-black p-4 text-sm text-zinc-200"><code>{children}</code></pre>
);

export default function DownloadPage() {
  return (
    <div className="min-h-screen bg-[#09090b] text-white pt-20 pb-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Download Zepra Browser</h1>
        <div className="mb-14"><DownloadStatus /></div>

        <section className="rounded-2xl border border-amber-400/30 bg-amber-400/5 p-6 mb-14">
          <h2 className="text-lg font-bold mb-2">Before you start</h2>
          <p className="text-zinc-300 leading-relaxed">
            Zepra is new. It does not keep sites apart in separate processes, and nobody outside the project has audited it.
            Keep another browser for banking, health, work accounts and anything else you could not afford to lose.
          </p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-6">Install</h2>
          <h3 className="font-semibold">Ubuntu 24.04, Debian 13 and newer</h3>
          <Command>{`sudo apt install ./zepra-browser_${VERSION}_amd64.deb`}</Command>
          <h3 className="font-semibold mt-8">Other distributions</h3>
          <Command>{`chmod +x ZepraBrowser-${VERSION}-x86_64.AppImage\n./ZepraBrowser-${VERSION}-x86_64.AppImage`}</Command>
          <p className="text-zinc-400 mt-6 leading-relaxed">Windows and macOS packages come in a later version.</p>
        </section>

        <section className="mb-14">
          <h2 className="text-2xl font-bold mb-4">Help test it</h2>
          <p className="text-zinc-300 leading-relaxed">
            Testing goes on after the release, and reports of slow or broken pages are what we need most. In Zepra, choose{' '}
            <strong>Report a problem</strong>: it opens a GitHub issue with your version and system filled in, and sends nothing
            until you submit it. You can also <a href={ISSUES_URL} className="underline underline-offset-4 hover:text-white">write one yourself</a>.
          </p>
        </section>

        <div className="border-t border-white/10 pt-10 flex flex-col sm:flex-row gap-4">
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 font-semibold transition-colors">
            <Github size={18} aria-hidden="true" /> Source on GitHub
          </a>
          <Link href="/sponsor" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 font-semibold transition-colors">
            <Heart size={18} aria-hidden="true" /> Sponsor the project
          </Link>
        </div>
      </div>
    </div>
  );
}
