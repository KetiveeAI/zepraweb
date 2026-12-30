"use client";

import React, { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react';
import { INKS, Ink, type Colour } from './ink';
import styles from './launch.module.css';

export type InkHandle = {
  /** Let a drop fall from a point on the screen, pushed sideways; "ink" picks the colour. */
  drip: (clientX: number, clientY: number, push: readonly [number, number], ink: number) => void;
  /** Throw every colour outwards from the middle. */
  burst: () => void;
};

const STILL = '/landing/ink.webp';
const FINE = 512, COARSE = 288;
/** Slower than this on average is too slow. Above 33 ms, as some browsers save power at 30 frames a second. */
const SLOW_MS = 40;

const scaled = (colour: Colour, by: number) => colour.map((c) => c * by) as unknown as Colour;

/**
 * The moving ink on the planet. A still picture of it is always there, and
 * is all there is with reduced motion, without WebGL 2, or on a computer too slow for more.
 */
export function InkCanvas({ paused, onRunning, ref }: { paused: boolean; onRunning: (running: boolean) => void; ref: Ref<InkHandle> }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ink = useRef<Ink | null>(null);
  const wake = useRef<() => void>(() => {});
  const pausedNow = useRef(paused);
  const moving = useRef(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    pausedNow.current = paused;
    wake.current();
  }, [paused]);

  useImperativeHandle(ref, () => {
    const place = (x: number, y: number) => {
      const box = canvas.current!.getBoundingClientRect();
      return [(x - box.left) / box.width, (y - box.top) / box.height] as const;
    };
    return {
      drip(clientX, clientY, push, n) {
        if (!moving.current) return;
        const [x, y] = place(clientX, clientY);
        ink.current?.drop(x, y, push, scaled(INKS[n % INKS.length], 0.55), 0.028);
      },
      burst() {
        if (!moving.current) return;
        INKS.forEach((colour, i) => {
          const a = (i / INKS.length) * Math.PI * 2;
          const [dx, dy] = [Math.cos(a), Math.sin(a)];
          ink.current?.drop(0.5 + dx * 0.1, 0.5 + dy * 0.1, [dx * 1.6, dy * 1.6], scaled(colour, 1.1), 0.07);
        });
      },
    };
  }, []);

  useEffect(() => {
    const surface = canvas.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0, last = 0, spent = 0, counted = 0, rows = FINE;
    let seen = true, stopped = false, broken = false;

    const run = (now: number) => {
      frame = 0;
      const sim = ink.current;
      if (!sim || !moving.current) return;
      const gap = last ? now - last : 16;
      last = now;
      sim.step(Math.min(gap, 33) / 1000);
      sim.draw();
      // Judge the speed over a second or so: first draw less finely, then give up
      if (gap < 250) { spent += gap; counted++; }
      if (counted === 60) {
        const slow = spent / counted > SLOW_MS;
        spent = counted = 0;
        if (slow && rows === FINE) sim.resize((rows = COARSE));
        else if (slow) { broken = true; setShown(false); settle(); return; }
      }
      frame = requestAnimationFrame(run);
    };

    const settle = () => {
      const go = !!ink.current && !broken && !stopped && !pausedNow.current && seen && !document.hidden && !reduced.matches;
      onRunning(!!ink.current && !broken && !reduced.matches);
      if (reduced.matches) setShown(false);
      else if (go) setShown(true);
      if (go === moving.current) return;
      moving.current = go;
      last = 0;
      if (go) frame = requestAnimationFrame(run);
      else cancelAnimationFrame(frame);
    };
    wake.current = settle;

    const start = () => {
      if (ink.current || stopped || broken || reduced.matches) return;
      const picture = new Image();
      picture.src = STILL;
      picture.decode().catch(() => null).then(() => {
        if (ink.current || stopped || reduced.matches) return;
        try {
          const sim = new Ink(surface, rows);
          if (picture.naturalWidth) sim.pour(picture);
          sim.draw();
          ink.current = sim;
          settle();
        } catch {
          broken = true; // the still picture stays
        }
      });
    };

    let before: { x: number; y: number; at: number } | null = null;
    let travelled = 0;
    const onMove = (e: PointerEvent) => {
      const sim = ink.current;
      if (!sim || !moving.current) return;
      const box = surface.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width, y = (e.clientY - box.top) / box.height;
      const was = before;
      before = { x, y, at: e.timeStamp };
      if (!was || e.timeStamp - was.at > 120 || y < 0 || y > 1) return;
      const seconds = Math.max(e.timeStamp - was.at, 8) / 1000;
      const cap = (v: number) => Math.max(-1.5, Math.min(1.5, v));
      const dx = (x - was.x) * (box.width / box.height), dy = y - was.y;
      travelled += Math.hypot(dx, dy);
      sim.drop(x, y, [cap(dx / seconds) * 0.35, cap(dy / seconds) * 0.35], scaled(INKS[Math.floor(travelled * 1.5) % INKS.length], 0.06), 0.03, [was.x, was.y]);
    };

    const sight = new IntersectionObserver(([entry]) => { seen = entry.isIntersecting; settle(); });
    const size = new ResizeObserver(() => {
      if (!ink.current) return;
      ink.current.resize();
      ink.current.draw();
    });
    const onReduced = () => { start(); settle(); };
    const onLost = (e: Event) => { e.preventDefault(); broken = true; setShown(false); settle(); };

    start();
    sight.observe(surface);
    size.observe(surface);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('visibilitychange', settle);
    reduced.addEventListener('change', onReduced);
    surface.addEventListener('webglcontextlost', onLost);
    return () => {
      stopped = true;
      moving.current = false;
      cancelAnimationFrame(frame);
      sight.disconnect();
      size.disconnect();
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('visibilitychange', settle);
      reduced.removeEventListener('change', onReduced);
      surface.removeEventListener('webglcontextlost', onLost);
      ink.current?.destroy();
      ink.current = null;
    };
  }, [onRunning]);

  return (
    <div className={styles.ink} aria-hidden="true">
      <canvas ref={canvas} data-shown={shown} />
    </div>
  );
}
