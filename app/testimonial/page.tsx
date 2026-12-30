import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Github, MessageSquarePlus } from 'lucide-react';
import { BetaList } from '@/components/landing/BetaList';
import { Stars } from '@/components/launch/Scenery';
import { ISSUES_URL, REPO_URL } from '@/app/lib/release';

const wrap = 'max-w-[1400px] mx-auto px-6 lg:px-8';
const main = 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-cream text-night font-semibold hover:bg-white transition-colors';
const quiet = 'inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/35 font-semibold hover:bg-white/10 transition-colors';

const PARTS = [
  { name: 'webCore', href: '/docs/webcore', text: 'Reads HTML and CSS and lays out the page.' },
  { name: 'ZepraScript', href: '/docs/zeprascript', text: 'Runs JavaScript.' },
  { name: 'NXRender', href: '/docs/nxrender', text: 'Draws text, pictures and effects.' },
  { name: 'NXNet', href: '/docs/networking', text: 'Fetches pages and checks certificates.' },
  { name: 'Developer tools', href: '/docs/devtools', text: 'Elements, console and network requests.' },
];

// From docs/test-reports/2026-12-30-release-check.md in the browser's repository
const MEASURED = [
  { value: '0', text: 'crashes in 75 page loads: 25 pages, three times each' },
  { value: '160 MB', text: 'of memory with one new tab open' },
  { value: '2.2 GB', text: 'with ten sites loaded; about 1 GB once the tabs in the background are unloaded' },
  { value: '1,613', text: 'of our own tests pass, all that we run' },
];

const TIERS = [
  { name: 'Platinum', from: '$100,000', colour: '#f1eff7' },
  { name: 'Gold', from: '$50,000', colour: '#ffd75e' },
  { name: 'Silver', from: '$10,000', colour: '#cfd3e6' },
  { name: 'Bronze', from: '$5,000', colour: '#ffb48a' },
  { name: 'Copper', from: '$1,000', colour: '#ff9a7a' },
];

export default function AboutPage() {
  return (
    <div className="bg-night text-white">
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-night via-indigo-deep to-berry -mt-[72px] pt-[72px]">
        <Stars className="absolute inset-0 -z-10 w-full h-full" />
        <div className={`${wrap} pt-20 lg:pt-28`}>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight max-w-4xl text-balance">We wrote our own browser engine</h1>
          <p className="mt-6 text-lg md:text-xl text-violet-100 max-w-2xl">
            Zepra is a web browser for Linux. The code that reads pages, runs scripts, draws and talks to the network is our own.
            There is no Chromium, Firefox or WebKit inside. For encryption and fonts we use the common libraries: OpenSSL, FreeType and HarfBuzz.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/download" className={main}>Go to the download page</Link>
            <Link href="/understand" className={quiet}>How it works</Link>
          </div>
          <Image
            src="/landing/wikipedia.webp"
            alt="Zepra Browser showing the Wikipedia article about web browsers"
            width={1440}
            height={660}
            priority
            sizes="(max-width: 1400px) 100vw, 1336px"
            className="mt-14 w-full h-auto rounded-t-xl sm:rounded-t-2xl"
          />
        </div>
      </section>

      <section id="testers" className={`${wrap} py-20 lg:py-28 grid lg:grid-cols-2 gap-8 lg:gap-20`}>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">From the people testing it</h2>
        <div>
          <p className="text-lg text-violet-100">
            Nobody has written to us yet. When testers do, their words go here, if they say yes.
          </p>
          <p className="mt-4 text-lg text-violet-100">Try the sites you open every day and tell us which ones were slow or broken.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/feedback" className={main}><MessageSquarePlus size={18} aria-hidden="true" /> Tell us how it went</Link>
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className={quiet}><Github size={18} aria-hidden="true" /> Report a problem</a>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-br from-plum to-berry">
        <div className={`${wrap} py-20 lg:py-28 grid lg:grid-cols-2 gap-8 lg:gap-20`}>
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">What is inside</h2>
            <p className="mt-4 text-lg text-violet-100">Five parts. Each has its own page in the docs.</p>
          </div>
          <ul className="divide-y divide-white/25">
            {PARTS.map((part) => (
              <li key={part.name} className="py-4 first:pt-0 grid sm:grid-cols-[11rem_1fr] gap-x-6">
                <Link href={part.href} className="text-xl font-bold underline underline-offset-4 decoration-white/40 hover:text-cream">{part.name}</Link>
                <p className="text-violet-50">{part.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${wrap} py-20 lg:py-28`}>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">What we measured</h2>
        <p className="mt-4 text-lg text-violet-100 max-w-2xl">
          Our own checks on 30 December 2026, on 24 popular sites and the new tab page. The{' '}
          <a href={`${REPO_URL}/tree/main/docs/test-reports`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-cream">reports</a>{' '}
          have every number, including the ones we missed.
        </p>
        <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
          {MEASURED.map(({ value, text }) => (
            <div key={text} className="flex flex-col-reverse justify-end">
              <dt className="mt-2 text-violet-200">{text}</dt>
              <dd className="text-4xl md:text-6xl font-bold tracking-tight text-cream whitespace-nowrap">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-indigo-deep">
        <div className={`${wrap} py-20 lg:py-28`}>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-10">What to expect from a first beta</h2>
          <BetaList />
          <Link href="/docs/development-status" className="inline-block mt-10 underline underline-offset-4 hover:text-cream">The full list</Link>
        </div>
      </section>

      <section className="bg-gradient-to-b from-indigo-deep to-plum">
        <div className={`${wrap} py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-20`}>
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Pay for some of it</h2>
            <p className="mt-4 text-lg text-violet-100 max-w-xl">Sponsors help pay for the work on Zepra. Any amount helps; these levels are for companies.</p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/sponsor" className={main}>Sponsor Zepra</Link>
              <a href="mailto:contact@zeprabrowser.com" className="underline underline-offset-4 hover:text-cream">Already a sponsor? Get listed</a>
            </div>
          </div>
          <ul className="divide-y divide-white/20">
            {TIERS.map((tier) => (
              <li key={tier.name} className="py-3 first:pt-0 flex items-baseline justify-between text-xl">
                <span className="font-bold" style={{ color: tier.colour }}>{tier.name}</span>
                <span className="text-violet-100">from {tier.from}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
