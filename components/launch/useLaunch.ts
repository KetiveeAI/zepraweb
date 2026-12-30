"use client";

import { useEffect, useState } from 'react';
import { LAUNCH_AT, type ReleaseAsset, type ReleaseStatus } from '@/app/lib/release';

/**
 * loading: the clock is not known yet (also what the server renders)
 * counting: before midnight
 * publishing: midnight has passed, but GitHub does not have the release yet
 * live: the release can be downloaded
 */
export type LaunchPhase = 'loading' | 'counting' | 'publishing' | 'live';

const ASK_AGAIN_MS = 30_000;

/** Whole seconds until the launch, the release's state and its files. */
export function useLaunch() {
  const [seconds, setSeconds] = useState<number | null>(null);
  const [release, setRelease] = useState<{ published: boolean; assets: ReleaseAsset[] }>({ published: false, assets: [] });
  const over = seconds === 0;

  // Count down on the second, by the server's clock once it is known
  useEffect(() => {
    let offset = 0;
    let timer = 0;
    let stopped = false;

    const step = () => {
      window.clearTimeout(timer);
      const left = LAUNCH_AT - (Date.now() + offset);
      setSeconds(Math.max(0, Math.ceil(left / 1000)));
      if (left > 0) timer = window.setTimeout(step, (left % 1000) + 5);
    };

    const asked = Date.now();
    fetch('/api/release', { cache: 'no-store', signal: AbortSignal.timeout(3000) })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((status: ReleaseStatus) => {
        if (stopped) return;
        // The answer was written about halfway between asking and getting it
        offset = status.now - (asked + Date.now()) / 2;
        setRelease({ published: status.published, assets: status.assets });
      })
      .catch(() => { /* count by the visitor's own clock */ })
      .finally(() => { if (!stopped) step(); });

    // A background tab's timers are slowed down: catch up when it is shown again
    const onShow = () => { if (!document.hidden) step(); };
    document.addEventListener('visibilitychange', onShow);
    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener('visibilitychange', onShow);
    };
  }, []);

  // After midnight, ask until the release is there
  useEffect(() => {
    if (!over || release.published) return;
    const ask = () => {
      fetch('/api/release', { cache: 'no-store' })
        .then((res) => (res.ok ? res.json() : null))
        .then((status: ReleaseStatus | null) => {
          if (status?.published) setRelease({ published: true, assets: status.assets });
        })
        .catch(() => { /* ask again next time */ });
    };
    ask();
    const timer = window.setInterval(ask, ASK_AGAIN_MS);
    return () => window.clearInterval(timer);
  }, [over, release.published]);

  const phase: LaunchPhase = seconds === null ? 'loading' : !over ? 'counting' : release.published ? 'live' : 'publishing';
  return { seconds, phase, assets: release.assets };
}
