"use client";

import { useCallback, useEffect, useRef, useState } from 'react';

const REMEMBER = 'zepra-day-sound';

/**
 * The clock's sound: tick and tock on alternate seconds, a bell at zero.
 * Browsers only allow sound after a click, so it starts off; the choice is remembered,
 * and falls back to off where the browser refuses.
 */
export function useTick(seconds: number | null) {
  const [on, setOn] = useState(false);
  const sounds = useRef<{ tick: HTMLAudioElement; tock: HTMLAudioElement; bell: HTMLAudioElement } | null>(null);
  const previous = useRef<number | null>(null);

  const load = useCallback(() => {
    if (!sounds.current) {
      const make = (name: string) => {
        const audio = new Audio(`/sounds/${name}.wav`);
        audio.preload = 'auto';
        return audio;
      };
      sounds.current = { tick: make('tick'), tock: make('tock'), bell: make('bell') };
    }
    return sounds.current;
  }, []);

  const play = useCallback((name: 'tick' | 'tock' | 'bell') => {
    const audio = load()[name];
    audio.currentTime = 0;
    return audio.play();
  }, [load]);

  useEffect(() => {
    let wanted = false;
    try { wanted = localStorage.getItem(REMEMBER) === 'on'; } catch { /* storage is off */ }
    if (wanted) play('tick').then(() => setOn(true)).catch(() => { /* needs a click first */ });
  }, [play]);

  const toggle = useCallback(() => {
    const next = !on;
    try { localStorage.setItem(REMEMBER, next ? 'on' : 'off'); } catch { /* storage is off */ }
    if (next) play('tick').then(() => setOn(true)).catch(() => setOn(false));
    else setOn(false);
  }, [on, play]);

  useEffect(() => {
    const before = previous.current;
    previous.current = seconds;
    if (!on || seconds === null || before === null || seconds === before || document.hidden) return;
    play(seconds === 0 ? 'bell' : seconds % 2 ? 'tick' : 'tock').catch(() => setOn(false));
  }, [on, play, seconds]);

  return { on, toggle };
}
