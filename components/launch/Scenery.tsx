import React from 'react';
import styles from './launch.module.css';

// x, y and size on a 1600 by 900 sky; the left is kept clear for the words
const STARS = [
  [150, 118, 3], [268, 150, 1.6], [402, 104, 2.4], [548, 140, 2], [676, 112, 1.8], [90, 660, 1.8], [330, 690, 2.2], [560, 660, 1.6],
  [790, 100, 2.4], [842, 160, 1.6], [805, 250, 3], [880, 330, 2.2], [905, 96, 2.8], [1010, 110, 1.8], [1120, 120, 2], [1235, 100, 3],
  [1330, 160, 1.8], [1432, 110, 2.4], [1520, 230, 3.4], [1562, 390, 2], [1575, 560, 2], [830, 610, 1.8], [770, 700, 2.4], [1500, 700, 1.8],
];

export function Stars({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" className={className ?? styles.stars} aria-hidden="true">
      {STARS.map(([x, y, r], i) => (
        <circle key={i} cx={x} cy={y} r={r} fill={i % 4 === 1 ? '#8f6bff' : '#fff'} opacity={i % 3 ? 0.85 : 0.55} className={i % 5 === 0 ? styles.twinkle : undefined} />
      ))}
    </svg>
  );
}

/** The sky, the water, and a cat on a cliff watching the planet. */
export function Scenery() {
  return (
    <div className={styles.scenery} aria-hidden="true">
      <Stars />
      <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMin slice" className={styles.stars}>
        <defs>
          <linearGradient id="cloud" x2="0" y2="1"><stop stopColor="#7b22b5" stopOpacity="0.7" /><stop offset="1" stopColor="#7b22b5" stopOpacity="0" /></linearGradient>
        </defs>
        <path fill="url(#cloud)" d="M820 215 q6 -58 62 -58 q44 0 60 34 q46 -12 60 24 Z" />
        <path fill="url(#cloud)" d="M1290 130 q14 -64 84 -64 q58 0 76 38 q58 -10 72 26 Z" />
      </svg>

      <div className={styles.water}>
        <svg viewBox="0 0 1600 200" preserveAspectRatio="none">
          <g fill="#ff8fe0" opacity="0.5">
            <path d="M760 22 L1500 16 L1380 24 Z M900 58 L1600 50 L1600 60 Z M680 104 L1420 96 L1280 108 Z M1000 150 L1600 140 L1600 152 Z" />
          </g>
          <g fill="#150a5c" opacity="0.65">
            <path d="M1060 34 L1600 28 L1600 42 Z M700 78 L1330 72 L1200 84 Z M880 128 L1600 118 L1600 132 Z M600 176 L1500 166 L1300 184 Z" />
          </g>
        </svg>
      </div>

      <svg viewBox="0 0 900 340" className={styles.cliff}>
        <defs>
          <linearGradient id="rock" x2="1" y2="0.4"><stop stopColor="#160848" /><stop offset="1" stopColor="#3a1296" /></linearGradient>
          <linearGradient id="leaf" x2="1" y2="0.25"><stop stopColor="#1b0d6b" /><stop offset="0.55" stopColor="#8a1f58" /><stop offset="1" stopColor="#ff6a4d" /></linearGradient>
          <linearGradient id="trunk" x2="1"><stop stopColor="#1b0d6b" /><stop offset="1" stopColor="#5a35c4" /></linearGradient>
        </defs>
        {/* Tree */}
        <path fill="url(#trunk)" d="M112 176 Q128 142 118 108 L82 84 L88 78 L122 98 L128 60 L138 60 L136 102 L166 82 L171 89 L138 118 Q138 150 156 176 Z" />
        <g fill="url(#leaf)">
          <circle cx="62" cy="66" r="42" /><circle cx="112" cy="36" r="36" /><circle cx="160" cy="54" r="40" /><circle cx="202" cy="82" r="28" /><circle cx="30" cy="92" r="26" />
        </g>
        <circle cx="152" cy="66" r="24" fill="#ff6a4d" opacity="0.45" /><circle cx="74" cy="72" r="22" fill="#8a1f58" opacity="0.6" />
        {/* Rock, with its edge out over the water */}
        <path fill="url(#rock)" d="M0 176 L250 172 L470 180 L640 158 L812 128 L786 160 L700 204 L664 262 L596 340 L0 340 Z" />
        <path fill="#0b0430" d="M0 192 L196 190 L330 204 L520 196 L700 172 L812 128 L786 160 L640 190 L520 220 L420 214 L300 236 L190 208 L0 214 Z" />
        <path fill="#0b0430" d="M60 340 L150 240 L128 340 Z M300 340 L352 250 L372 340 Z M480 340 L560 232 L540 340 Z" opacity="0.8" />
        {/* Cat, seen from behind */}
        <g transform="translate(700 74)">
          <g className={styles.tail}><path d="M-18 66 Q-48 70 -48 42 Q-48 26 -60 22" fill="none" stroke="#0b0430" strokeWidth="9" strokeLinecap="round" /></g>
          <path fill="#0b0430" d="M-14 4 Q-32 32 -28 66 Q0 78 30 62 Q32 30 14 4 Z" />
          <path fill="#0b0430" d="M-23 -8 L-22 -36 L-8 -25 Q0 -28 8 -25 L22 -36 L23 -8 Q24 14 0 14 Q-24 14 -23 -8 Z" />
          <path fill="none" stroke="#ff7fd0" strokeWidth="2.4" strokeLinecap="round" d="M9 -25 L22 -35 L23 -8 Q23 3 16 9 Q31 32 30 60" />
        </g>
      </svg>
    </div>
  );
}
