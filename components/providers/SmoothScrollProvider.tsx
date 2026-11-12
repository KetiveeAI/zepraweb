"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import 'lenis/dist/lenis.css';

export function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Lenis takes over scrolling, so the browser's own jump to a #fragment
    // (e.g. a shared link to one blog post) never happens: do it here, on
    // load and whenever the hash changes. The offset clears the fixed navbar.
    const scrollToHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const target = id ? document.getElementById(id) : null;
      if (target) lenis.scrollTo(target, { offset: -96, immediate: true });
    };
    const initialJump = window.setTimeout(scrollToHash, 100);
    window.addEventListener("hashchange", scrollToHash);

    return () => {
      window.clearTimeout(initialJump);
      window.removeEventListener("hashchange", scrollToHash);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
