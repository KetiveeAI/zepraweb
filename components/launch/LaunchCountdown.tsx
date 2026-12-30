"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { LAUNCH_AT, RELEASES_URL, VERSION } from '@/app/lib/release';
import { Dial, handTip } from './Dial';
import type { InkHandle } from './InkCanvas';
import { Planet } from './Planet';
import { Platforms } from './Platforms';
import { Scenery } from './Scenery';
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
const quiet = 'inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-white/35 font-semibold hover:bg-white/10 transition-colors';

export function LaunchCountdown() {
  const { seconds, phase, assets } = useLaunch();
  const sound = useTick(seconds);
  const localTime = useSyncExternalStore(noChanges, localLaunchTime, () => null);
  const dial = useRef<SVGSVGElement>(null);
  const ink = useRef<InkHandle>(null);
  const [paused, setPaused] = useState(false);
  const [inkRuns, setInkRuns] = useState(false);
  const counted = useRef(false);

  const over = phase === 'publishing' || phase === 'live';
  const parts = [
    { label: 'days', value: seconds === null ? '--' : two(Math.floor(seconds / 86400)) },
    { label: 'hours', value: seconds === null ? '--' : two(Math.floor(seconds / 3600) % 24) },
    { label: 'minutes', value: seconds === null ? '--' : two(Math.floor(seconds / 60) % 60) },
    { label: 'seconds', value: seconds === null ? '--' : two(seconds % 60) },
  ];

  // The second hand leaves a drop of ink at each tick; at midnight they all go at once
  useEffect(() => {
    if (seconds === null) return;
    if (seconds > 0) {
      counted.current = true;
      if (!dial.current) return;
      const tip = handTip(dial.current, seconds);
      ink.current?.drip(tip.x, tip.y, [tip.along[0] * 0.9, tip.along[1] * 0.9], seconds);
    } else if (counted.current) {
      counted.current = false;
      ink.current?.burst();
    }
  }, [seconds]);

  return (
    <section className={styles.first}>
      <Scenery />
      <div className={`${styles.stage} relative max-w-[1400px] mx-auto px-6 lg:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-14 lg:gap-16 items-center`}>
        <div className="min-w-0 relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance">Ketivee Zepra Day</h1>
          <p className="mt-4 text-lg text-violet-100 max-w-xl text-pretty">
            {phase === 'live'
              ? `Zepra Browser ${VERSION} is out. It runs on Linux and has its own engine, so there is no Chromium, Firefox or WebKit inside.`
              : `Zepra Browser ${VERSION} comes out at midnight in India, as 1 January 2027 begins. It runs on Linux and has its own engine.`}
          </p>

          {/* Always on the page, so that screen readers notice when it fills */}
          <div role="status">
            {over && <p className="mt-8 text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-cream">{phase === 'live' ? 'It’s here.' : 'It’s time.'}</p>}
            {phase === 'publishing' && (
              <p className="mt-6 text-violet-100 max-w-xl">
                The files are not here yet. The download links appear on this page by themselves; you can also watch the{' '}
                <a href={RELEASES_URL} className="underline underline-offset-4 hover:text-white">releases page</a>.
              </p>
            )}
          </div>
          {!over && (
            <div className={`${styles.digits} mt-8 grid grid-cols-4 gap-3 sm:gap-6 max-w-xl`} role="timer" aria-live="off">
              {parts.map((part) => (
                <div key={part.label}>
                  <div className="text-[clamp(2.75rem,14vw,6.5rem)] lg:text-[clamp(4rem,6.6vw,6.5rem)] leading-none font-bold tracking-tighter text-cream">{part.value}</div>
                  <div className="mt-2 text-sm text-violet-100">{part.label}</div>
                </div>
              ))}
            </div>
          )}

          {!over && localTime && <p className="mt-6 text-violet-100">Where you are, that is {localTime}.</p>}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/download" className="inline-flex items-center px-5 py-3 rounded-xl bg-cream text-night font-semibold hover:bg-white transition-colors">
              {phase === 'live' ? 'How to install it' : 'Download page'}
            </Link>
            {!over && (
              <button type="button" onClick={sound.toggle} className={quiet}>
                {sound.on ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
                {sound.on ? 'Turn off the ticking' : 'Turn on the ticking'}
              </button>
            )}
            {inkRuns && (
              <button type="button" onClick={() => setPaused(!paused)} className={quiet}>
                {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
                {paused ? 'Move the colours' : 'Stop the colours'}
              </button>
            )}
          </div>
        </div>

        <div className={styles.sky}>
          <Planet ink={ink} paused={paused} onRunning={setInkRuns}>
            {!over && <Dial ref={dial} seconds={seconds} />}
          </Planet>
          {over && (
            <div className={styles.panel}>
              <h2 className="sr-only">Download Zepra</h2>
              <Platforms phase={phase} assets={assets} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
