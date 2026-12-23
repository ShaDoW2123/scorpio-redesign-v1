"use client";

import { useEffect, useRef, useState } from "react";

interface CountUpProps {
  target: number;
  suffix?: string;
  durationMs?: number;
}

export function CountUp({ target, suffix = "", durationMs = 420 }: CountUpProps) {
  const [display, setDisplay] = useState(target);
  const elRef = useRef<HTMLSpanElement>(null);
  const ranRef = useRef(false);

  useEffect(() => {
    const node = elRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplay(target);
      return;
    }

    const startVal = Math.round(target * 0.78);
    let rafId = 0;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries[0]?.isIntersecting || ranRef.current) return;
        ranRef.current = true;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / durationMs, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplay(Math.round(startVal + eased * (target - startVal)));
          if (progress < 1) {
            rafId = requestAnimationFrame(tick);
          }
        };
        rafId = requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs]);

  return (
    <span ref={elRef}>
      {display}
      {suffix}
    </span>
  );
}
