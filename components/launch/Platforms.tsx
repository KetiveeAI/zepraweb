import React from 'react';
import { Download } from 'lucide-react';
import { RELEASES_URL, VERSION, type ReleaseAsset } from '@/app/lib/release';
import type { LaunchPhase } from './useLaunch';

const megabytes = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;

const SYSTEMS = [
  { name: 'Linux', note: 'Ubuntu 24.04, Debian 13 or newer, 64-bit', files: [{ ends: ['.deb'], label: 'Ubuntu, Debian (.deb)' }, { ends: ['.AppImage'], label: 'Other Linux (AppImage)' }] },
  { name: 'Windows', note: null, files: [{ ends: ['.exe', '.msi'], label: 'Download for Windows' }] },
  { name: 'macOS', note: null, files: [{ ends: ['.dmg', '.pkg'], label: 'Download for macOS' }] },
];

/**
 * A download for each system. The links are the files in the GitHub release, so Windows and
 * macOS get theirs once a release has them; until then the list says so.
 */
export function Platforms({ phase, assets }: { phase: LaunchPhase; assets: ReleaseAsset[] }) {
  const live = phase === 'live';
  const releasePage = `${RELEASES_URL}/tag/v${VERSION}`;

  return (
    <div>
      <ul className="divide-y divide-white/15">
        {SYSTEMS.map((system, index) => {
          const files = live
            ? system.files.flatMap(({ ends, label }) => {
                const file = assets.find((a) => ends.some((end) => a.name.endsWith(end)));
                return file ? [{ label, href: file.url, size: megabytes(file.size) }] : [];
              })
            : [];
          // Released, but the list of files did not load: the release page has them
          if (live && index === 0 && files.length === 0) files.push({ label: 'Open the download page', href: releasePage, size: '' });

          return (
            <li key={system.name} className="py-4 first:pt-0 last:pb-0">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-xl font-bold text-white">{system.name}</h3>
                {files.length === 0 && (
                  <span className="text-sm text-violet-200">
                    {system.name !== 'Linux' ? 'Not ready yet' : phase === 'publishing' ? 'Not here yet' : 'From 12:00 am India time, 1 January'}
                  </span>
                )}
              </div>
              {system.note && <p className="text-sm text-violet-200">{system.note}</p>}
              {files.length > 0 && (
                <div className="mt-3 flex flex-col gap-2">
                  {files.map((file, i) => (
                    <a
                      key={file.href}
                      href={file.href}
                      className={`flex items-center gap-2 rounded-xl px-4 py-3 font-semibold transition-colors ${
                        i === 0 ? 'bg-cream text-night hover:bg-white' : 'border border-white/30 text-white hover:bg-white/10'
                      }`}
                    >
                      <Download size={18} aria-hidden="true" /> {file.label}
                      <span className="ml-auto font-normal">{file.size}</span>
                    </a>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
      {live && (
        <a href={releasePage} className="mt-4 inline-block text-sm text-violet-200 underline underline-offset-4 hover:text-white">Checksums and release notes</a>
      )}
    </div>
  );
}
