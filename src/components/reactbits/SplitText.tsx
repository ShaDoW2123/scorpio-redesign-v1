"use client";

import { Fragment, useEffect, useRef } from "react";
import gsap from "gsap";

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export function SplitText({ text, className = "", delay = 0 }: SplitTextProps) {
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const words = el.querySelectorAll<HTMLElement>("[data-split-word]");
    if (!words.length) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        { y: 10, opacity: 1 },
        {
          y: 0,
          opacity: 1,
          duration: 0.36,
          stagger: 0.025,
          delay,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay]);

  const tokens = text.split(" ");

  return (
    <span ref={containerRef} className={className}>
      {tokens.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="rb-split-wrap">
            <span data-split-word className="rb-split-word">
              {word}
            </span>
          </span>
          {index < tokens.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </span>
  );
}
