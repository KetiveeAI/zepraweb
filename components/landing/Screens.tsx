"use client";

import React, { useRef, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';

const SCREENS = [
  { id: 'whats-new', name: 'First start', height: 660, alt: 'Zepra’s What’s new page, with a drawing of a cat wearing headphones', text: 'After you install it, nine cats show you what is in this version. Yes, there is music.' },
  { id: 'wikipedia', name: 'Wikipedia', height: 660, alt: 'An English Wikipedia article in Zepra, with its contents list on the left', text: 'The article about web browsers, opened in Zepra.' },
  { id: 'wikipedia-hindi', name: 'Hindi', height: 660, alt: 'A Hindi Wikipedia article in Zepra', text: 'The same article in Hindi.' },
  { id: 'new-tab', name: 'New tab', height: 900, alt: 'A new tab with the time, the date, the Zepra logo and a search box', text: 'The time, a search box and nothing to scroll past. Customize changes the look.' },
];

/** Real pictures of Zepra, one at a time. */
export function Screens() {
  const [at, setAt] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = SCREENS[at];

  const onKeyDown = (e: KeyboardEvent) => {
    const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: SCREENS.length - 1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = (to + SCREENS.length) % SCREENS.length;
    setAt(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label="Pictures of Zepra" onKeyDown={onKeyDown} className="flex flex-wrap gap-2">
        {SCREENS.map(({ id, name }, i) => (
          <button
            key={id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button" role="tab" id={`tab-${id}`} aria-selected={i === at} aria-controls="screen" tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
            className={`px-4 py-2 rounded-full font-semibold transition-colors ${i === at ? 'bg-cream text-night' : 'text-violet-100 hover:bg-white/10'}`}
          >
            {name}
          </button>
        ))}
      </div>
      <div id="screen" role="tabpanel" tabIndex={0} aria-labelledby={`tab-${screen.id}`} className="mt-5">
        <div className="relative aspect-[1440/660] overflow-hidden rounded-xl sm:rounded-2xl bg-[#efe9fb]">
          {SCREENS.map(({ id, height, alt }, i) => (
            <Image
              key={id} src={`/landing/${id}.webp`} width={1440} height={height} sizes="(max-width: 1400px) 100vw, 1336px"
              alt={i === at ? alt : ''} aria-hidden={i !== at}
              className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-300 motion-reduce:transition-none ${i === at ? '' : 'opacity-0'}`}
            />
          ))}
        </div>
        <p className="mt-4 text-violet-100">{screen.text}</p>
      </div>
    </div>
  );
}
