"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export interface HeroCardItem {
  id: string;
  title: string;
  imageSrc: string;
  alt: string;
}

export interface HeroShowcaseProps {
  prefixLine1: string;
  prefixLine2: string;
  rotatingWords: string[];
  subtitle: string;
  cards: HeroCardItem[];
  wordIntervalMs?: number;
  accentHighlightColor?: string;
  accentTextColor?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
}

const SLIDE_GAP_DESKTOP = 12;
const SLIDE_GAP_MOBILE = 9;
const BASE_SLOTS_PER_SEC = 0.24;

export function HeroShowcase({
  prefixLine1,
  prefixLine2,
  rotatingWords,
  subtitle,
  cards,
  wordIntervalMs = 2400,
  accentTextColor = "#6d1218",
  primaryCtaLabel = "Get a Quote",
  primaryCtaHref = "#quote",
  secondaryCtaLabel = "View our work",
  secondaryCtaHref = "/work",
}: HeroShowcaseProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const words = useMemo(
    () => (rotatingWords.length > 0 ? rotatingWords : ["Growth."]),
    [rotatingWords]
  );

  // Rotating highlighted word synced to Atlas's exact morph width + sweep + blur cadence
  const [wordIndex, setWordIndex] = useState(0);
  const [boxWidth, setBoxWidth] = useState<number | null>(null);
  const [highlightTick, setHighlightTick] = useState(0);
  const sizerRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (prefersReduced || words.length <= 1) return;
    let id = 0;
    const startLoop = () => {
      if (id) return;
      id = window.setInterval(() => {
        setWordIndex((prev) => (prev + 1) % words.length);
        setHighlightTick((prev) => prev + 1);
      }, wordIntervalMs);
    };

    const onSplashEnd = () => startLoop();
    if (document.documentElement.classList.contains("splash-active")) {
      window.addEventListener("scorpio:splash-end", onSplashEnd, { once: true });
    } else {
      startLoop();
    }

    return () => {
      window.removeEventListener("scorpio:splash-end", onSplashEnd);
      if (id) window.clearInterval(id);
    };
  }, [prefersReduced, wordIntervalMs, words.length]);

  const currentWord = prefersReduced ? words[0] : words[wordIndex];

  useLayoutEffect(() => {
    const measure = () => {
      if (!sizerRef.current) return;
      const w = Math.ceil(sizerRef.current.getBoundingClientRect().width);
      if (w > 0) setBoxWidth(w);
    };
    measure();
    if (document.fonts && "ready" in document.fonts) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [currentWord]);

  // Double cards to >= 20 slots so both ultra-wide edges remain populated past viewport
  const slots = useMemo(() => {
    if (cards.length === 0) return [];
    const list: (HeroCardItem & { slotKey: string })[] = [];
    const minSlots = Math.max(20, cards.length * 2);
    for (let i = 0; i < minSlots; i++) {
      const card = cards[i % cards.length];
      list.push({ ...card, slotKey: `${card.id}-${i}` });
    }
    return list;
  }, [cards]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const stateRef = useRef({
    scrollPos: 0,
    velocity: 0,
    dragging: false,
    lastPointerX: 0,
    lastTime: 0,
    lastScrollY: 0,
    hovered: false,
    inView: true,
    stageWidth: 1440,
    maxH: 344,
    baseW: 248,
    gap: SLIDE_GAP_DESKTOP,
  });

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const wake = () => window.dispatchEvent(new CustomEvent("hero-carousel-wake"));

    const updateMetrics = () => {
      const w = stage.clientWidth || 1440;
      const isMobile = w < 640;
      const maxH = isMobile ? 210 : w < 960 ? 280 : 344;
      const baseW = Math.round(maxH * 0.72);
      stateRef.current.stageWidth = w;
      stateRef.current.maxH = maxH;
      stateRef.current.baseW = baseW;
      stateRef.current.gap = isMobile ? SLIDE_GAP_MOBILE : SLIDE_GAP_DESKTOP;
      for (const el of cardRefs.current) {
        if (el) {
          el.style.width = `${baseW}px`;
          el.style.height = `${maxH}px`;
        }
      }
      wake();
    };
    updateMetrics();

    let metricsRaf = 0;
    const scheduleMetrics = () => {
      if (!metricsRaf) {
        metricsRaf = window.requestAnimationFrame(() => {
          metricsRaf = 0;
          updateMetrics();
        });
      }
    };

    const ro = new ResizeObserver(scheduleMetrics);
    ro.observe(stage);

    const onWheelNative = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
        e.preventDefault();
        stateRef.current.scrollPos += e.deltaX / 240;
        stateRef.current.velocity = (e.deltaX / 240) * 14;
        wake();
      }
    };
    stage.addEventListener("wheel", onWheelNative, { passive: false });

    const io = new IntersectionObserver(
      (entries) => {
        stateRef.current.inView = entries[0]?.isIntersecting ?? true;
        if (stateRef.current.inView) wake();
      },
      { rootMargin: "200px" }
    );
    io.observe(stage);

    stateRef.current.lastScrollY = window.scrollY;
    const onScroll = () => {
      if (prefersReduced) return;
      const currY = window.scrollY;
      const dy = currY - stateRef.current.lastScrollY;
      stateRef.current.lastScrollY = currY;
      if (Math.abs(dy) < 0.25) return;

      // Scroll down (dy > 0) -> right-to-left (increase scrollPos); Scroll up -> reverse left-to-right
      stateRef.current.scrollPos += dy * 0.0042;
      stateRef.current.velocity = Math.max(-2.6, Math.min(2.6, dy * 0.025));
      wake();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      if (metricsRaf) window.cancelAnimationFrame(metricsRaf);
      ro.disconnect();
      io.disconnect();
      stage.removeEventListener("wheel", onWheelNative);
      window.removeEventListener("scroll", onScroll);
    };
  }, [prefersReduced]);

  useEffect(() => {
    if (slots.length === 0) return;

    let rafId = 0;
    const n = slots.length;

    const layoutCards = () => {
      const s = stateRef.current;
      const maxH = s.maxH;
      const minH = maxH * 0.62;
      const baseW = s.baseW;
      const centerX = s.stageWidth * 0.5;
      const gap = s.gap;

      const wrapped = ((s.scrollPos % n) + n) % n;
      const floorIdx = Math.floor(wrapped);
      const frac = wrapped - floorIdx;

      // Render 15 slots (-7 .. +7) so cards extend smoothly beyond both edges with zero pop-in
      const halfSpan = 7;
      const computed = [];

      for (let k = -halfSpan; k <= halfSpan; k++) {
        const distSlots = k - frac;
        const focus = Math.exp(-(distSlots * distSlots) * 0.42);
        const height = minH + (maxH - minH) * focus;
        const aspect = 0.85 - 0.13 * focus;
        const width = height * aspect;
        const scaleX = width / baseW;
        const scaleY = height / maxH;
        const slotIndex = (((floorIdx + k) % n) + n) % n;
        computed.push({
          k,
          distSlots,
          focus,
          width,
          height,
          scaleX,
          scaleY,
          slotIndex,
          x: 0,
        });
      }

      const zeroIdx = halfSpan;
      const oneIdx = halfSpan + 1;
      const w0 = computed[zeroIdx].width;
      const w1 = computed[oneIdx].width;
      const pairSpan = (w0 + w1) * 0.5 + gap;
      computed[zeroIdx].x = centerX - frac * pairSpan;
      computed[oneIdx].x = computed[zeroIdx].x + pairSpan;

      for (let i = zeroIdx - 1; i >= 0; i--) {
        computed[i].x =
          computed[i + 1].x -
          (computed[i + 1].width + computed[i].width) * 0.5 -
          gap;
      }
      for (let i = oneIdx + 1; i < computed.length; i++) {
        computed[i].x =
          computed[i - 1].x +
          (computed[i - 1].width + computed[i].width) * 0.5 +
          gap;
      }

      const usedSet = new Set<number>();
      for (const item of computed) {
        if (usedSet.has(item.slotIndex)) continue;
        usedSet.add(item.slotIndex);
        const el = cardRefs.current[item.slotIndex];
        if (!el) continue;

        const leftX = item.x - item.width * 0.5;
        const topY = (maxH - item.height) * 0.5;
        const absDist = Math.abs(item.distSlots);
        // Smooth edge opacity decay past slot 4.6 so outer slots dissolve gently
        const cardOpacity =
          absDist > 4.6 ? Math.max(0, 1 - (absDist - 4.6) / 2.2) : 1;

        el.style.transform = `translate3d(${leftX.toFixed(2)}px, ${topY.toFixed(
          2
        )}px, 0) scale(${item.scaleX.toFixed(4)}, ${item.scaleY.toFixed(4)})`;
        el.style.opacity = cardOpacity.toFixed(3);
        el.style.zIndex = String(Math.round(item.focus * 20) + 1);
      }

      for (let i = 0; i < n; i++) {
        if (!usedSet.has(i)) {
          const el = cardRefs.current[i];
          if (el) {
            el.style.opacity = "0";
            el.style.transform = "translate3d(-9999px, 0, 0)";
          }
        }
      }
    };

    const tick = (now: number) => {
      const s = stateRef.current;
      const dt = s.lastTime ? Math.min(0.05, (now - s.lastTime) / 1000) : 0.016;
      s.lastTime = now;

      if (!s.dragging) {
        if (!prefersReduced && s.inView) {
          const speedMult = s.hovered ? 0.32 : 1;
          s.scrollPos += BASE_SLOTS_PER_SEC * speedMult * dt;
        }
        if (Math.abs(s.velocity) > 0.0005) {
          s.scrollPos += s.velocity * dt;
          s.velocity *= Math.pow(0.92, dt * 60);
        } else {
          s.velocity = 0;
        }
      }

      layoutCards();

      const needsNextFrame =
        s.inView &&
        (s.dragging || Math.abs(s.velocity) > 0.0005 || !prefersReduced);

      if (needsNextFrame) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
        s.lastTime = 0;
      }
    };

    const wake = () => {
      if (!rafId) {
        stateRef.current.lastTime = 0;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    window.addEventListener("hero-carousel-wake", wake);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("hero-carousel-wake", wake);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, slots.length]);

  const wakeCarousel = () => {
    window.dispatchEvent(new CustomEvent("hero-carousel-wake"));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    s.dragging = true;
    s.lastPointerX = e.clientX;
    s.velocity = 0;
    wakeCarousel();
    if (e.pointerType !== "touch") {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // ignore
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = stateRef.current;
    if (!s.dragging) return;
    const dx = e.clientX - s.lastPointerX;
    s.lastPointerX = e.clientX;
    const deltaSlots = -dx / 210;
    s.scrollPos += deltaSlots;
    s.velocity = deltaSlots * 26;
    wakeCarousel();
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
    wakeCarousel();
  };

  const isSecondaryExternal =
    secondaryCtaHref.startsWith("http://") ||
    secondaryCtaHref.startsWith("https://");

  return (
    <section className="motion-hero-section" aria-labelledby="hero-heading">
      <div className="motion-hero-inner">
        <h1
          id="hero-heading"
          className="motion-hero-h1"
          aria-label={`${prefixLine1} ${prefixLine2} ${words[0]}`}
        >
          <span aria-hidden="true" className="motion-hero-line1">
            {prefixLine1}
          </span>
          <span aria-hidden="true" className="motion-hero-line2">
            <span>{prefixLine2}</span>
            <motion.span
              className="motion-word-rotator"
              animate={{ width: boxWidth ?? "auto" }}
              transition={
                prefersReduced
                  ? { duration: 0.01 }
                  : { type: "spring", damping: 34, stiffness: 320 }
              }
              style={{ color: accentTextColor }}
            >
              {/* Highlight wash + sheen + cursor design preserved; ReactBits RotatingText char spring animation */}
              <motion.span
                key={`marker-${highlightTick}`}
                className="motion-word-marker"
                initial={prefersReduced ? false : { opacity: 0.95, scaleX: 0.88 }}
                animate={{ opacity: [0.95, 0.88, 0.45], scaleX: 1 }}
                transition={{
                  duration: 1.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              {!prefersReduced && (
                <motion.span
                  key={`sheen-${highlightTick}`}
                  className="motion-word-sheen"
                  initial={{ x: "-110%", opacity: 0.78 }}
                  animate={{ x: "115%", opacity: 0 }}
                  transition={{
                    duration: 0.68,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />
              )}
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={currentWord}
                  className="motion-word-text"
                  aria-hidden="true"
                >
                  {Array.from(currentWord).map((char, charIdx) => (
                    <motion.span
                      key={`${charIdx}-${char}`}
                      className="motion-word-char"
                      initial={
                        prefersReduced ? false : { y: "100%", opacity: 0 }
                      }
                      animate={{
                        y: 0,
                        opacity: 1,
                        transition: prefersReduced
                          ? { duration: 0.01 }
                          : {
                              type: "spring",
                              damping: 25,
                              stiffness: 300,
                              delay: charIdx * 0.024,
                            },
                      }}
                      exit={
                        prefersReduced
                          ? { opacity: 0, transition: { duration: 0.01 } }
                          : {
                              y: "-120%",
                              opacity: 0,
                              transition: {
                                duration: 0.2,
                                ease: [0.5, 0, 0.75, 0],
                                delay: charIdx * 0.016,
                              },
                            }
                      }
                    >
                      {char === " " ? "\u00A0" : char}
                    </motion.span>
                  ))}
                </motion.span>
              </AnimatePresence>
              <span
                className="motion-word-cursor"
                style={{ backgroundColor: accentTextColor }}
                aria-hidden="true"
              />
            </motion.span>
          </span>
          <span ref={sizerRef} aria-hidden="true" className="motion-word-sizer">
            {currentWord}
          </span>
        </h1>
      </div>

      {/* Atlas-matched Center-Focus Dynamic-Scale Carousel */}
      <div
        ref={stageRef}
        className="motion-hero-carousel"
        aria-label="Project showcase carousel"
        onMouseEnter={() => {
          stateRef.current.hovered = true;
        }}
        onMouseLeave={() => {
          stateRef.current.hovered = false;
          stateRef.current.dragging = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="motion-hero-track">
          {slots.map((card, idx) => (
            <div
              key={card.slotKey}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="motion-hero-card"
            >
              <img src={card.imageSrc} alt={card.alt} draggable={false} />
            </div>
          ))}
        </div>

        <div className="motion-hero-fade motion-hero-fade-left" aria-hidden="true" />
        <div className="motion-hero-fade motion-hero-fade-right" aria-hidden="true" />
      </div>

      <div className="motion-hero-bottom">
        <p className="motion-hero-subcopy">{subtitle}</p>

        <div className="motion-hero-ctas">
          <a href={primaryCtaHref} className="atlas-hero-cta">
            <span className="atlas-hero-cta-pill">{primaryCtaLabel}</span>
            <span className="atlas-hero-cta-circle" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={2.1} />
            </span>
          </a>

          <a
            href={secondaryCtaHref}
            target={isSecondaryExternal ? "_blank" : undefined}
            rel={isSecondaryExternal ? "noopener noreferrer" : undefined}
            className="hero-cta-whatsapp"
          >
            <span>{secondaryCtaLabel}</span>
            <ArrowRight size={14} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
