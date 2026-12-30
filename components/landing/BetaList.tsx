import React from 'react';
import { CheckCircle2, CircleDashed } from 'lucide-react';

// From the release notes; keep the two in step
const WORKS = [
  'Reading sites such as GitHub, BBC News, Reddit and Wikipedia',
  'Tabs, history, bookmarks, downloads and find in page',
  'Audio, video and picture-in-picture',
  'Text in Hindi and other Indian scripts',
  'Your tabs back after a crash, and sign-ins that last after you close Zepra',
];
const NOT_YET = [
  'Windows and macOS',
  'Google Search, Stack Overflow and DuckDuckGo, which turn away browsers they do not know. Amazon and Wikipedia sometimes do too',
  'YouTube videos longer than about a minute',
  'Netflix, Chrome extensions, sync and a password manager',
];

export function BetaList() {
  return (
    <div className="grid md:grid-cols-2 gap-10">
      {[{ title: 'Works', items: WORKS, Icon: CheckCircle2, colour: 'text-cream' }, { title: 'Doesn’t work yet', items: NOT_YET, Icon: CircleDashed, colour: 'text-blossom' }].map(({ title, items, Icon, colour }) => (
        <div key={title}>
          <h3 className="text-xl font-bold mb-4">{title}</h3>
          <ul className="space-y-3 text-violet-100">
            {items.map((item) => (
              <li key={item} className="flex items-start gap-3"><Icon size={18} className={`${colour} shrink-0 mt-1`} aria-hidden="true" /> {item}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
