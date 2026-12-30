import type { Metadata } from 'next';
import Link from 'next/link';
import { BetaList } from '@/components/landing/BetaList';
import { ParcelCat } from '@/components/landing/ParcelCat';
import { Screens } from '@/components/landing/Screens';
import { LaunchCountdown } from '@/components/launch/LaunchCountdown';

export const metadata: Metadata = {
  title: 'Ketivee Zepra Day | ZepraBrowser 0.1.0-beta, 1 January 2027',
  description: 'Zepra Browser 0.1.0-beta, a Linux browser with its own engine. Out at 12:00 am India time on 1 January 2027.',
};

export default function Home() {
  return (
    <div className="bg-night text-white">
      <LaunchCountdown />

      <section className="bg-gradient-to-b from-[#1d0f6e] to-indigo-deep">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 pt-20 pb-10 lg:pt-28 lg:pb-14">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-8">This is what it looks like</h2>
          <Screens />
        </div>
      </section>

      <section className="bg-gradient-to-b from-indigo-deep to-plum">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-[1.7fr_1fr] gap-14 lg:gap-20 items-end">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Before you download it</h2>
            <p className="text-lg text-violet-100 mb-10 max-w-2xl">
              This is a first beta. Keep your current browser for banking, health and work accounts.
            </p>
            <BetaList />
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link href="/download" className="px-5 py-3 rounded-xl bg-cream text-night font-semibold hover:bg-white transition-colors">Go to the download page</Link>
              <Link href="/understand" className="underline underline-offset-4 hover:text-cream">How Zepra works</Link>
              <Link href="/docs/development-status" className="underline underline-offset-4 hover:text-cream">The full list</Link>
            </div>
          </div>
          <div className="w-full max-w-xs lg:max-w-none mx-auto"><ParcelCat /></div>
        </div>
      </section>
    </div>
  );
}
