"use client";

import React, { useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX } from 'lucide-react';
import { LAUNCH_AT, RELEASES_URL, VERSION } from '@/app/lib/release';
import { Dial } from './Dial';
import { ReleaseDownloads } from './ReleaseDownloads';
import { useLaunch } from './useLaunch';
import { useTick } from './useTick';
import styles from './launch.module.css';

const INDIA = 'Asia/Kolkata';
const noChanges = () => () => {};

/** The launch in the visitor's own time, or null in India and on the server. */
function localLaunchTime(): string | null {
  const show = (timeZone?: string) =>
    new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', hour12: true, timeZone })
      .format(LAUNCH_AT);
  return show() === show(INDIA) ? null : show();
}

const two = (n: number) => String(n).padStart(2, '0');

export function LaunchCountdown() {
  const { seconds, phase, assets } = useLaunch();
  const sound = useTick(seconds);
  const localTime = useSyncExternalStore(noChanges, localLaunchTime, () => null);

  const over = phase === 'publishing' || phase === 'live';
  const parts = [
    { label: 'days', value: seconds === null ? '--' : two(Math.floor(seconds / 86400)) },
    { label: 'hours', value: seconds === null ? '--' : two(Math.floor(seconds / 3600) % 24) },
    { label: 'minutes', value: seconds === null ? '--' : two(Math.floor(seconds / 60) % 60) },
    { label: 'seconds', value: seconds === null ? '--' : two(seconds % 60) },
  ];

  return (
    <section className="max-w-[1400px] mx-auto px-6 lg:px-8 pt-14 pb-20 lg:min-h-[calc(100svh-72px)] grid lg:grid-cols-[1.35fr_1fr] gap-14 lg:gap-20 items-center">
      <div className="min-w-0">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">Ketivee Zepra Day</h1>
        <p className="mt-4 text-lg text-zinc-300 max-w-xl text-pretty">
          {phase === 'live'
            ? `Zepra Browser ${VERSION} is out: a Linux browser with its own engine, not built on Chromium, Firefox or WebKit.`
            : `Zepra Browser ${VERSION}, a Linux browser with its own engine, comes out at midnight in India as 1 January 2027 begins.`}
        </p>

        {over ? (
          <div className="mt-10" role="status">
            <p className="text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight">{phase === 'live' ? 'It’s here.' : 'It’s time.'}</p>
            <div className="mt-8">
              {phase === 'live' ? (
                <ReleaseDownloads assets={assets} />
              ) : (
                <p className="text-zinc-300 max-w-xl">
                  The files are going up now. The download appears here by itself; you can also watch the{' '}
                  <a href={RELEASES_URL} className="underline underline-offset-4 hover:text-white">releases page</a>.
                </p>
              )}
            </div>
          </div>
        ) : (
          <div className={`${styles.digits} mt-10 grid grid-cols-4 gap-3 sm:gap-6 max-w-2xl`} role="timer" aria-live="off">
            {parts.map((part) => (
              <div key={part.label}>
                <div className="text-[clamp(2.75rem,14vw,7rem)] lg:text-[clamp(5rem,8vw,7.5rem)] leading-none font-bold tracking-tighter">{part.value}</div>
                <div className="mt-2 text-sm text-zinc-400">{part.label}</div>
              </div>
            ))}
          </div>
        )}

        {!over && localTime && <p className="mt-6 text-zinc-400">Where you are, that is {localTime}.</p>}

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          {!over && (
            <button
              type="button"
              onClick={sound.toggle}
              aria-pressed={sound.on}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors"
            >
              {sound.on ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
              {sound.on ? 'Ticking: on' : 'Turn on the ticking'}
            </button>
          )}
          <Link href="/testimonial" className="text-zinc-300 underline underline-offset-4 hover:text-white">What Zepra is</Link>
          <Link href="/docs/development-status" className="text-zinc-300 underline underline-offset-4 hover:text-white">What works and what doesn’t yet</Link>
        </div>
      </div>

      <div className="w-full max-w-[22rem] lg:max-w-none mx-auto">
        <Dial seconds={seconds} />
      </div>
    </section>
  );
}
