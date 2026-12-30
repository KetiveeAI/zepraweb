"use client";

import React from 'react';
import { Platforms } from './Platforms';
import { useLaunch } from './useLaunch';

/** The download list, which turns into links by itself when the release is out. */
export function DownloadStatus() {
  const { phase, assets } = useLaunch();
  return (
    <div className="rounded-3xl bg-indigo-deep border border-white/15 p-6 sm:p-8" role="status">
      <h2 className="sr-only">Choose your system</h2>
      <Platforms phase={phase} assets={assets} />
    </div>
  );
}
