import React, { type ReactNode, type Ref } from 'react';
import { InkCanvas, type InkHandle } from './InkCanvas';
import styles from './launch.module.css';

// Half-width, thickness and colour of each band of the ring
const BANDS = [
  { a: 186, width: 9, colour: '#ff7fd0' },
  { a: 174, width: 8, colour: '#c71fa6' },
  { a: 163, width: 10, colour: '#ffc48c' },
  { a: 150, width: 9, colour: '#f03bbd' },
];

/** One side of the ring: the far side goes behind the planet, the near side in front. */
function Ring({ near }: { near: boolean }) {
  return (
    <svg viewBox="-200 -200 400 400" className={near ? styles.ringNear : styles.ringFar} aria-hidden="true">
      <g transform="rotate(-17)">
        {BANDS.map(({ a, width, colour }) => (
          <path key={a} d={`M${-a} 0 A${a} ${a * 0.25} 0 0 ${near ? 0 : 1} ${a} 0`} stroke={colour} strokeWidth={width} />
        ))}
      </g>
    </svg>
  );
}

/** A ringed planet with ink moving on it. What it carries, a clock for instance, sits on top. */
export function Planet({ paused, onRunning, ink, children }: {
  paused: boolean; onRunning: (running: boolean) => void; ink: Ref<InkHandle>; children: ReactNode;
}) {
  return (
    <div className={styles.planet}>
      <Ring near={false} />
      <div className={styles.face}><InkCanvas ref={ink} paused={paused} onRunning={onRunning} /></div>
      <Ring near />
      {children}
    </div>
  );
}
