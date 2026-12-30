import React, { type ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import styles from '@/components/landing/landing.module.css';

export const metadata: Metadata = {
  title: 'How Zepra Browser works',
  description: 'What happens between typing an address and seeing the page, and which part of Zepra does it.',
};

const Code = ({ children }: { children: string }) => (
  <pre className="overflow-x-auto p-5 text-sm leading-relaxed font-mono"><code>{children}</code></pre>
);

const Tree = () => (
  <svg viewBox="0 0 360 190" className="w-full h-auto p-4" role="img" aria-label="html contains body; body contains h1 and script; h1 contains the text Hello World">
    <g fill="none" stroke="#a81f93" strokeWidth="2"><path d="M180 36 V60 M180 88 L100 112 M180 88 L262 112 M100 140 V156" /></g>
    <g fontFamily="monospace" fontSize="14" textAnchor="middle" fill="#0c0533">
      {[['html', 180, 22, 64], ['body', 180, 74, 64], ['h1', 100, 126, 52], ['script', 262, 126, 76]].map(([t, x, y, w]) => (
        <g key={t}><rect x={Number(x) - Number(w) / 2} y={Number(y) - 14} width={w} height="28" rx="6" fill="#ffd9f1" /><text x={x} y={Number(y) + 5}>{t}</text></g>
      ))}
      <text x="100" y="174">“Hello World”</text>
    </g>
  </svg>
);

const Boxes = () => (
  <svg viewBox="0 0 360 190" className="w-full h-auto p-4" role="img" aria-label="A box for the heading inside a box for the page">
    <g fill="none" stroke="#a81f93" strokeWidth="2"><rect x="10" y="10" width="340" height="170" /><rect x="30" y="50" width="300" height="60" fill="#ffd9f1" /></g>
    <g fontFamily="monospace" fontSize="13" fill="#0c0533"><text x="20" y="30">body</text><text x="40" y="85">h1</text></g>
    <g stroke="#0c0533" strokeWidth="1.5"><path d="M30 130 H330 M30 124 V136 M330 124 V136" /></g>
    <text x="180" y="152" textAnchor="middle" fontFamily="monospace" fontSize="13" fill="#0c0533">as wide as the window allows</text>
  </svg>
);

const STEPS: { title: string; part: string; href: string; text: string; picture: ReactNode }[] = [
  {
    title: 'Fetch it', part: 'NXNet', href: '/docs/networking',
    text: 'NXNet looks up the address, connects, checks the site’s certificate and asks for the page. What comes back is plain text.',
    picture: <Code>{'<body>\n  <h1>Hello World</h1>\n  <script>\n    const h1 = document.querySelector("h1");\n    h1.textContent += "!";\n  </script>\n</body>'}</Code>,
  },
  {
    title: 'Read it', part: 'webCore', href: '/docs/webcore',
    text: 'webCore turns that text into a tree, so everything on the page has a place. Style sheets are read here too.',
    picture: <Tree />,
  },
  {
    title: 'Run its scripts', part: 'ZepraScript', href: '/docs/zeprascript',
    text: 'ZepraScript is the JavaScript engine. It compiles each script and runs it, and the script can change the tree. This one adds an exclamation mark.',
    picture: <Code>{'h1.textContent\n\n  before   "Hello World"\n  after    "Hello World!"'}</Code>,
  },
  {
    title: 'Measure it', part: 'webCore', href: '/docs/webcore',
    text: 'Now webCore works out where every box goes and how big it is. Resize the window and it does this again.',
    picture: <Boxes />,
  },
  {
    title: 'Draw it', part: 'NXRender', href: '/docs/nxrender',
    text: 'NXRender draws the text, pictures and effects with OpenGL. That is the page you see.',
    picture: <div className={`${styles.drawn} aspect-[2/1] rounded-xl grid place-items-center`}><span className="text-4xl sm:text-5xl font-bold text-black">Hello World!</span></div>,
  },
];

export default function UnderstandPage() {
  return (
    <div className="bg-gradient-to-b from-night via-indigo-deep to-plum text-white">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-20 pb-24">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-5">How Zepra works</h1>
        <p className="text-lg text-violet-100 max-w-2xl">
          Most browsers use Chromium, Firefox’s Gecko or WebKit to show pages. Zepra has its own code for that.
          Here is a tiny page on its way through it.
        </p>

        <ol className="mt-16 space-y-14">
          {STEPS.map((step, i) => (
            <li key={step.title} className="grid md:grid-cols-2 gap-6 md:gap-14 items-center">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold"><span className="text-cream">{i + 1}.</span> {step.title}</h2>
                <p className="mt-3 text-violet-100 leading-relaxed">{step.text}</p>
                <Link href={step.href} className="mt-3 inline-block underline underline-offset-4 hover:text-cream">More about {step.part}</Link>
              </div>
              <div className={`${styles.sheet} min-w-0 overflow-hidden`}>{step.picture}</div>
            </li>
          ))}
        </ol>

        <section className="mt-20 rounded-3xl bg-night/60 p-6 sm:p-10">
          <h2 className="text-2xl font-bold mb-3">What is missing</h2>
          <p className="text-violet-100 leading-relaxed max-w-3xl">
            Zepra does not keep sites apart in separate processes yet, and nobody outside the project has audited it.
            Bigger browsers do both. Until Zepra does too, use another browser for banking, health and work accounts.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/download" className="px-5 py-3 rounded-xl bg-cream text-night font-semibold hover:bg-white transition-colors">Go to the download page</Link>
            <Link href="/docs/development-status" className="underline underline-offset-4 hover:text-cream">What works and what doesn’t</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
