"use client";

import React from 'react';
import Link from 'next/link';
import { RELEASES_URL, VERSION } from '@/app/lib/release';
import { ReleaseDownloads } from './ReleaseDownloads';
import { useLaunch } from './useLaunch';

export function DownloadStatus() {
  const { phase, assets } = useLaunch();

  if (phase === 'live') return <ReleaseDownloads assets={assets} />;
  if (phase === 'publishing') {
    return (
      <p className="text-zinc-300" role="status">
        The files are going up now, and the buttons appear here by themselves. You can also watch the{' '}
        <a href={RELEASES_URL} className="underline underline-offset-4 hover:text-white">releases page</a>.
      </p>
    );
  }
  return (
    <p className="text-zinc-300">
      Zepra {VERSION} comes out at 12:00 am India time on 1 January 2027. The download buttons appear here then.{' '}
      <Link href="/" className="underline underline-offset-4 hover:text-white">See the countdown</Link>
    </p>
  );
}
