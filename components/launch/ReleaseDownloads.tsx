import React from 'react';
import { Download } from 'lucide-react';
import { RELEASES_URL, VERSION, type ReleaseAsset } from '@/app/lib/release';

const megabytes = (bytes: number) => `${Math.round(bytes / 1_000_000)} MB`;

/** The buttons for a published release; the release page itself if its files are not known. */
export function ReleaseDownloads({ assets }: { assets: ReleaseAsset[] }) {
  const deb = assets.find((a) => a.name.endsWith('.deb'));
  const appImage = assets.find((a) => a.name.endsWith('.AppImage'));
  const files = [
    deb && { file: deb, label: 'Ubuntu and Debian (.deb)', main: true },
    appImage && { file: appImage, label: 'Other Linux (AppImage)', main: !deb },
  ].filter((f) => !!f);

  return (
    <div>
      <div className="flex flex-col sm:flex-row flex-wrap gap-3">
        {files.map(({ file, label, main }) => (
          <a
            key={file.name}
            href={file.url}
            className={`inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold transition-colors ${
              main ? 'bg-white text-black hover:bg-zinc-200' : 'border border-white/20 text-white hover:bg-white/10'
            }`}
          >
            <Download size={18} aria-hidden="true" /> {label}
            <span className={`font-normal ${main ? 'text-zinc-600' : 'text-zinc-400'}`}>{megabytes(file.size)}</span>
          </a>
        ))}
        {files.length === 0 && (
          <a
            href={`${RELEASES_URL}/tag/v${VERSION}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold bg-white text-black hover:bg-zinc-200 transition-colors"
          >
            <Download size={18} aria-hidden="true" /> Open the download page
          </a>
        )}
      </div>
      <p className="mt-4 text-sm text-zinc-400">
        For 64-bit Linux: Ubuntu 24.04, Debian 13 or newer.{' '}
        <a href={`${RELEASES_URL}/tag/v${VERSION}`} className="underline underline-offset-4 hover:text-white">Checksums and release notes</a>
      </p>
    </div>
  );
}
