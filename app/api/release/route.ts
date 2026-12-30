import { NextResponse } from 'next/server';
import { LAUNCH_AT, REPO_URL, VERSION, type ReleaseAsset, type ReleaseStatus } from '@/app/lib/release';

export const dynamic = 'force-dynamic';

const API = `https://api.github.com/repos/${new URL(REPO_URL).pathname.slice(1)}/releases/tags/v${VERSION}`;
const DOWNLOADS = `${REPO_URL}/releases/download/`;

// GitHub allows 60 anonymous requests an hour from one address, so however many
// visitors ask at midnight, GitHub is asked at most once in this time.
const KEEP_MS = 75_000;

type Found = Pick<ReleaseStatus, 'published' | 'assets'>;
const NOT_YET: Found = { published: false, assets: [] };
let last: { at: number; found: Promise<Found> } | null = null;

async function askGitHub(previous: Found): Promise<Found> {
  try {
    const res = await fetch(API, {
      cache: 'no-store',
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'zepraweb' },
      signal: AbortSignal.timeout(8000),
    });
    if (res.status === 404) return NOT_YET;
    if (!res.ok) return previous;
    const release = await res.json();
    if (release.draft) return NOT_YET;
    const assets: ReleaseAsset[] = (release.assets ?? [])
      .map((a: { name: string; browser_download_url: string; size: number }) => ({
        name: a.name, url: a.browser_download_url, size: a.size,
      }))
      .filter((a: ReleaseAsset) => a.url.startsWith(DOWNLOADS));
    return { published: true, assets };
  } catch {
    return previous; // GitHub is unreachable: keep the last answer
  }
}

export async function GET() {
  const now = Date.now();
  let found = NOT_YET;
  if (now >= LAUNCH_AT) {
    if (!last || now - last.at >= KEEP_MS) {
      const previous = last ? await last.found : NOT_YET;
      // Another request may have asked while this one waited
      if (!last || now - last.at >= KEEP_MS) last = { at: now, found: askGitHub(previous) };
    }
    found = await last.found;
  }
  const status: ReleaseStatus = { now: Date.now(), ...found };
  return NextResponse.json(status, { headers: { 'Cache-Control': 'no-store' } });
}
