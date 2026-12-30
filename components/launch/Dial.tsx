import React from 'react';
import styles from './launch.module.css';

const MARKS = Array.from({ length: 60 }, (_, i) => i);

/**
 * A clock showing India's time. The angles come from the seconds left, so the three
 * hands only ever move forward and all reach twelve at the launch.
 */
export function Dial({ seconds }: { seconds: number | null }) {
  const left = seconds ?? 0;
  const turn = (degrees: number) => ({ transform: `rotate(${degrees}deg)` });

  return (
    <svg viewBox="-110 -110 220 220" className={styles.dial} data-ready={seconds !== null} aria-hidden="true">
      <circle r="106" className={styles.rim} />
      {MARKS.map((i) => (
        <line
          key={i}
          y1={-98}
          y2={i % 5 ? -94 : -86}
          transform={`rotate(${i * 6})`}
          className={i === 0 ? styles.noon : i % 5 ? styles.minuteMark : styles.hourMark}
        />
      ))}
      <g className={styles.hands}>
        <line y1="12" y2="-50" className={styles.hour} style={turn(-left / 120)} />
        <line y1="14" y2="-76" className={styles.minute} style={turn(-left / 10)} />
        <g className={styles.second} style={turn(-left * 6)}>
          <line y1="22" y2="-90" />
          <circle r="4" />
        </g>
      </g>
    </svg>
  );
}
