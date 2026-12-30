// The one place that says what is being released and when.
export const VERSION = '0.1.0-beta';
/** Midnight in India at the start of 1 January 2027. */
export const LAUNCH_AT = Date.parse('2027-01-01T00:00:00+05:30');
export const REPO_URL = 'https://github.com/ketiveezepra/Zepra';
export const RELEASES_URL = `${REPO_URL}/releases`;
export const ISSUES_URL = `${REPO_URL}/issues`;

export type ReleaseAsset = { name: string; url: string; size: number };
export type ReleaseStatus = {
  /** The server's clock, so a visitor's wrong clock can't shift the countdown. */
  now: number;
  published: boolean;
  assets: ReleaseAsset[];
};
