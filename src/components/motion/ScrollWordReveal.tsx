"use client";

import { useMemo, useRef } from "react";
import {
  motion,
  MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";

export interface ScrollWordRevealProps {
  text: string;
  /** Multi-word phrase to tint in emerald accent (matches Atlas's "after launch" highlight) */
  accentPhrase?: string;
  /** Optional individual words fallback for highlighting */
  highlightWords?: string[];
  className?: string;
  inactiveOpacity?: number;
  highlightColor?: string;
}

interface RevealWordProps {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
  isAccent: boolean;
  still: boolean;
  highlightColor?: string;
}

function normalizeToken(token: string) {
  return token.toLowerCase().replace(/[^\p{L}\p{N}']/gu, "");
}

function RevealWord({
  word,
  index,
  total,
  progress,
  isAccent,
  still,
  highlightColor,
}: RevealWordProps) {
  const opacity = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);

  return (
    <>
      <span className="rt-w">
        {word}
        <motion.span
          aria-hidden="true"
          className={isAccent ? "rt-ink rt-accent" : "rt-ink"}
          style={{
            opacity: still ? 1 : opacity,
            color: isAccent && highlightColor ? highlightColor : undefined,
          }}
        >
          {word}
        </motion.span>
      </span>{" "}
    </>
  );
}

export function ScrollWordReveal({
  text,
  accentPhrase = "after launch",
  highlightWords = [],
  className = "",
  highlightColor,
}: ScrollWordRevealProps) {
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const prefersReduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "center 0.5"],
  });

  const { words, accentIndices } = useMemo(() => {
    const splitWords = text.trim().split(/\s+/);
    const matchedIndices = new Set<number>();

    const phraseTokens = accentPhrase
      .trim()
      .split(/\s+/)
      .map(normalizeToken)
      .filter(Boolean);

    if (phraseTokens.length > 0) {
      splitWords.forEach((_, idx) => {
        const isMatch = phraseTokens.every(
          (tok, offset) => normalizeToken(splitWords[idx + offset] ?? "") === tok
        );
        if (isMatch) {
          phraseTokens.forEach((_, offset) => matchedIndices.add(idx + offset));
        }
      });
    }

    if (matchedIndices.size === 0 && highlightWords.length > 0) {
      const highlightSet = new Set(highlightWords.map(normalizeToken));
      splitWords.forEach((word, idx) => {
        if (highlightSet.has(normalizeToken(word))) {
          matchedIndices.add(idx);
        }
      });
    }

    return { words: splitWords, accentIndices: matchedIndices };
  }, [text, accentPhrase, highlightWords]);

  return (
    <section
      className={`al-reveal-section ${className}`}
      aria-label="After launch"
    >
      <div className="al-wrap">
        <div className="al-reveal">
          <p ref={containerRef} className="rt" data-fade-m="true">
            {words.map((word, idx) => (
              <RevealWord
                key={`${word}-${idx}`}
                word={word}
                index={idx}
                total={words.length}
                progress={scrollYProgress}
                isAccent={accentIndices.has(idx)}
                still={prefersReduced}
                highlightColor={highlightColor}
              />
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
