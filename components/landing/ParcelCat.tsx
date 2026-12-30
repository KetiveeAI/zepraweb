import React from 'react';
import styles from './landing.module.css';

/** The cat from Zepra's What's New page, coming out of a parcel. */
export function ParcelCat() {
  return (
    <svg viewBox="60 32 160 146" className={styles.parcel} role="img" aria-label="A cat looks out of a parcel">
      <g transform="translate(140 88)"><g className={styles.pop}>
        <path className={styles.fur} d="M-30 -6 L-27 -37 L-10 -25 Q0 -28 10 -25 L27 -37 L30 -6 Q35 23 0 24 Q-35 23 -30 -6 Z" />
        <path fill="#f59ad2" stroke="none" d="M-24 -28 L-15 -22 L-24 -14 Z M24 -28 L15 -22 L24 -14 Z" />
        <g className={styles.blink} fill="#2b1b4d" stroke="none"><ellipse cx="-13" cy="-3" rx="3.6" ry="4.8" /><ellipse cx="13" cy="-3" rx="3.6" ry="4.8" /></g>
        <path fill="#f59ad2" d="M-4 4 L4 4 L0 8 Z" />
        <path d="M0 8 Q-1 14 -8 12 M0 8 Q1 14 8 12" />
        <path strokeWidth="2" d="M-20 6 L-41 2 M-20 10 L-40 13 M20 6 L41 2 M20 10 L40 13" />
        <path className={styles.fur} d="M-34 27 Q-36 14 -27 14 Q-18 14 -18 27 M18 27 Q18 14 27 14 Q36 14 34 27" />
      </g></g>
      <rect fill="#ffb48a" x="86" y="122" width="108" height="50" rx="4" /><path d="M140 122 L140 172" />
      <path fill="#ff9ad8" d="M86 122 L74 106 L128 106 L140 122 Z M194 122 L206 106 L152 106 L140 122 Z" />
    </svg>
  );
}
