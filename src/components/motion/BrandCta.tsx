"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { useScroll, useSpring, useMotionValueEvent } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/scorpio";
import {
  SCORPIO_MARK_AMBER,
  SCORPIO_MARK_OXBLOOD,
  SCORPIO_MARK_SQ_BOTTOM,
  SCORPIO_MARK_SQ_TOP,
  SCORPIO_MARK_SQ_TRANSFORM,
} from "@/components/ScorpioMark";

declare global {
  interface Window {
    __scorpioCtaReady?: boolean;
  }
}

export interface BrandCtaProps {
  id?: string;
  brandLeft?: string;
  brandRight?: string;
  showLogo?: boolean;
  ruleLeft?: string;
  ruleRight?: string;
  headingLine1?: string;
  headingLine2Prefix?: string;
  rotatingWords?: string[];
  tagLabel?: string;
  tagMore?: string;
  bodyText?: string;
  primaryCtaLabel?: string;
  primaryCtaHref?: string;
  secondaryCtaLabel?: string;
  secondaryCtaHref?: string;
  stripSlot?: React.ReactNode;
}

const REDUCED_MQ = "(prefers-reduced-motion: reduce)";

const subscribeMedia = (query: string) => (cb: () => void) => {
  if (typeof window === "undefined") return () => {};
  const mql = window.matchMedia(query);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
};

function useMediaQueryMatch(query: string) {
  return useSyncExternalStore(
    subscribeMedia(query),
    () => window.matchMedia(query).matches,
    () => false
  );
}

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const smoothstep = (t: number) => t * t * (3 - 2 * t);

function applyWordVisual(
  el: HTMLElement | null,
  progress: number,
  translateVal?: string,
  allowBlur = true
) {
  if (!el) return;
  el.style.opacity = progress.toFixed(3);
  el.style.filter =
    !allowBlur || progress > 0.995
      ? ""
      : `blur(${((1 - progress) * 6).toFixed(2)}px)`;
  el.style.scale = (0.96 + 0.04 * progress).toFixed(4);
  if (translateVal !== undefined) {
    el.style.translate = translateVal;
  }
}

/** Multi-layered glossy 3D Scorpio twin-arrow emblem for optional rotating CTA slot */
function Scorpio3DEmblem({ faceId }: { faceId: string }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const redGrad = `${uid}-${faceId}-red`;
  const amberGrad = `${uid}-${faceId}-amber`;
  const dropFilter = `${uid}-${faceId}-drop`;

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id={redGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#992028" />
          <stop offset="50%" stopColor={SCORPIO_MARK_OXBLOOD} />
          <stop offset="100%" stopColor="#3b0a0e" />
        </linearGradient>
        <linearGradient id={amberGrad} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbb040" />
          <stop offset="55%" stopColor={SCORPIO_MARK_AMBER} />
          <stop offset="100%" stopColor="#99420e" />
        </linearGradient>
        <filter id={dropFilter} x="-15%" y="-15%" width="130%" height="130%">
          <feDropShadow
            dx="0"
            dy="2.5"
            stdDeviation="2.5"
            floodColor="#240609"
            floodOpacity="0.28"
          />
        </filter>
      </defs>
      <g filter={`url(#${dropFilter})`} transform={SCORPIO_MARK_SQ_TRANSFORM}>
        <path d={SCORPIO_MARK_SQ_TOP} fill={`url(#${redGrad})`} />
        <path d={SCORPIO_MARK_SQ_BOTTOM} fill={`url(#${amberGrad})`} />
      </g>
    </svg>
  );
}

interface CharToken {
  c: string;
  typed: boolean;
}

const toTokens = (word: string, typed = false): CharToken[] =>
  Array.from(word).map((c) => ({ c, typed }));

function RotatingWord({
  words,
  ready,
  reduced,
}: {
  words: string[];
  ready: boolean;
  reduced: boolean;
}) {
  const safeWords = words.length > 0 ? words : ["rank it."];
  const [tokens, setTokens] = useState<CharToken[]>(() =>
    toTokens(safeWords[0], false)
  );
  const [lit, setLit] = useState(true);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const textRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const rw = wrapRef.current;
    const inner = textRef.current?.parentElement;
    if (!rw || !inner) return;
    let rwRaf = 0;
    const ro = new ResizeObserver(() => {
      if (!rwRaf) {
        rwRaf = window.requestAnimationFrame(() => {
          rwRaf = 0;
          rw.style.width = `${inner.offsetWidth}px`;
        });
      }
    });
    ro.observe(inner);
    return () => {
      if (rwRaf) window.cancelAnimationFrame(rwRaf);
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    if (reduced || !ready || safeWords.length < 2) return;

    let cancelled = false;
    let timerId = 0;
    let visible = true;

    const el = wrapRef.current;
    const io = el
      ? new IntersectionObserver(([entry]) => {
          visible = Boolean(entry?.isIntersecting);
        })
      : null;
    if (el && io) io.observe(el);

    const wait = (ms: number) =>
      new Promise<void>((resolve) => {
        timerId = window.setTimeout(resolve, ms);
      });

    const loop = async () => {
      let idx = 0;
      await wait(1600);
      while (!cancelled) {
        while ((!visible || document.hidden) && !cancelled) {
          await wait(200);
        }
        if (cancelled) return;

        const current = safeWords[idx];
        const next = safeWords[(idx + 1) % safeWords.length];
        setLit(false);

        for (let len = Array.from(current).length - 1; len >= 0; len -= 1) {
          if (cancelled) return;
          await wait(45);
          setTokens((prev) => prev.slice(0, len));
        }

        if (cancelled) return;
        await wait(260);

        const nextTokens = toTokens(next, true);
        for (let len = 1; len <= nextTokens.length; len += 1) {
          if (cancelled) return;
          await wait(70);
          setTokens(nextTokens.slice(0, len));
        }

        if (cancelled) return;
        setLit(true);
        idx = (idx + 1) % safeWords.length;
        await wait(2000);
      }
    };

    loop();

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
      io?.disconnect();
    };
  }, [ready, reduced, safeWords]);

  const rendered = reduced ? toTokens(safeWords[0], false) : tokens;

  return (
    <span aria-live="off" className="rw-live">
      <span className="rw-slot" aria-hidden="true">
        {safeWords.map((w) => (
          <span key={w} className="rw-ghost" data-c={w} />
        ))}
        <span
          ref={wrapRef}
          aria-hidden="true"
          className="rw rw-lime"
          data-lit={lit ? "true" : undefined}
        >
          <span className="rw-hl" />
          <span className="rw-inner">
            <span ref={textRef} className="rw-text">
              {rendered.map((ch, idx) => (
                <span
                  key={`${idx}-${ch.c}`}
                  className={ch.typed ? "rw-ch rw-typed" : "rw-ch"}
                  data-c={ch.c}
                />
              ))}
            </span>
            <span className="rw-caret" />
          </span>
        </span>
      </span>
    </span>
  );
}

/** Stacked miniature client mark pill matching Atlas's `.ht.ct-tag` hover/auto-fan badge */
function ClientPileTag({
  label,
  more,
  reduced,
}: {
  label: string;
  more: string;
  reduced: boolean;
}) {
  const [tapOpen, setTapOpen] = useState(false);
  const [autoOpen, setAutoOpen] = useState(false);
  const tagRef = useRef<HTMLDivElement | null>(null);
  const interactedRef = useRef(false);
  const clearTimerRef = useRef<() => void>(() => {});

  const dismissAuto = () => {
    if (!interactedRef.current) {
      interactedRef.current = true;
      clearTimerRef.current();
      setAutoOpen(false);
    }
  };

  useEffect(() => {
    if (reduced) return;
    const tag = tagRef.current;
    const section = tag?.closest(".bc");
    if (!tag || !section) return;

    let inView = false;
    let delayTimer = 0;
    let closeTimer = 0;

    const clearDelay = () => {
      window.clearTimeout(delayTimer);
      delayTimer = 0;
    };

    clearTimerRef.current = () => {
      clearDelay();
      window.clearTimeout(closeTimer);
    };

    const maybeTrigger = () => {
      if (interactedRef.current) {
        clearDelay();
        return;
      }
      const grown = section.hasAttribute("data-grown");
      if (inView && grown && !delayTimer) {
        delayTimer = window.setTimeout(() => {
          delayTimer = 0;
          if (interactedRef.current) return;
          interactedRef.current = true;
          setAutoOpen(true);
          closeTimer = window.setTimeout(() => setAutoOpen(false), 2500);
        }, 3000);
      } else if ((!inView || !grown) && delayTimer) {
        clearDelay();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        maybeTrigger();
      },
      { threshold: 0.9 }
    );
    io.observe(tag);

    const mo = new MutationObserver(maybeTrigger);
    mo.observe(section, { attributes: true, attributeFilter: ["data-grown"] });

    return () => {
      io.disconnect();
      mo.disconnect();
      clearTimerRef.current();
    };
  }, [reduced]);

  return (
    <div
      ref={tagRef}
      className="ht ct-tag"
      data-open={tapOpen || autoOpen ? "true" : undefined}
      onPointerUp={(e) => {
        dismissAuto();
        if (e.pointerType === "touch") setTapOpen((v) => !v);
      }}
      onPointerEnter={dismissAuto}
      onPointerDown={dismissAuto}
      onFocus={dismissAuto}
      role="group"
      aria-label={label}
    >
      <span className="ht-pile" aria-hidden="true">
        {/* 4 Mini Client Emblem Tiles */}
        <span
          className="ht-thumb ht-thumb-logo"
          style={{ "--i": 0, background: "#5e1116" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <circle cx="12" cy="12" r="8.5" stroke="#ffffff" strokeWidth="2.1" />
            <path
              d="M12 7v5l3.5 2.5"
              stroke="#ffffff"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span
          className="ht-thumb ht-thumb-logo"
          style={{ "--i": 1, background: "#f59e2d" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <rect
              x="4"
              y="4"
              width="16"
              height="16"
              rx="3.5"
              stroke="#1a1a19"
              strokeWidth="2"
            />
            <path
              d="M8.5 8.5v7M15.5 8.5v7M8.5 12h7"
              stroke="#1a1a19"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span
          className="ht-thumb ht-thumb-logo"
          style={{ "--i": 2, background: "#2e2e2e" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path
              d="M12 4L4 9.2L12 14.5L20 9.2L12 4Z"
              stroke="#ffffff"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />
            <path
              d="M6.8 11.8v6c0 1.3 2.3 2.4 5.2 2.4s5.2-1.1 5.2-2.4v-6"
              stroke="#ffffff"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
          </svg>
        </span>
        <span
          className="ht-thumb ht-thumb-logo"
          style={{ "--i": 3, background: "#f9f9f9" } as React.CSSProperties}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none">
            <path
              d="M4 19h16M6.5 19V8l5.5-2.8L17.5 8v11"
              stroke="#1a1a19"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
      {more && (
        <span className="ht-more" aria-hidden="true">
          {more}
        </span>
      )}
      <span className="ht-text">{label}</span>
    </div>
  );
}

export function BrandCta({
  id = "quote",
  brandLeft = "Scorpio",
  brandRight = "Technologies",
  showLogo = false,
  ruleLeft = "Digital marketing studio",
  ruleRight = "From audit to growth",
  headingLine1 = "Ready to grow?",
  headingLine2Prefix = "Let's",
  rotatingWords = ["rank it.", "build it.", "launch it."],
  tagLabel = "Brands we've worked with",
  tagMore = "+5",
  bodyText = "Book a free consultation or quote. No commitment. We reply within 24 hours.",
  primaryCtaLabel = "Get a free quote",
  primaryCtaHref = "/contact",
  secondaryCtaLabel = "Send a message",
  secondaryCtaHref = COMPANY_INFO.whatsappUrl,
  stripSlot,
}: BrandCtaProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const prefersReduced = useMediaQueryMatch(REDUCED_MQ);
  const disableGrow = prefersReduced;

  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const brandRef = useRef<HTMLDivElement | null>(null);
  const leftWordRef = useRef<HTMLSpanElement | null>(null);
  const rightWordRef = useRef<HTMLSpanElement | null>(null);
  const logoRef = useRef<HTMLSpanElement | null>(null);
  const ruleRef = useRef<HTMLDivElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);
  const revealNodesRef = useRef<HTMLElement[]>([]);

  const [ctaReady, setCtaReady] = useState(disableGrow);

  const metricsRef = useRef({
    aL: 0,
    sR: 0,
    dxA: 0,
    dxS: 0,
    rowBot: 0,
    logoBot: 0,
    W: 0,
    H: 0,
    y0: 0,
    w0: 0,
    x1: 0,
    w1: 0,
    t1: 0,
    h1: 0,
    R: 40,
  });

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  const springProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 38,
    mass: 0.5,
    restDelta: 0.0005,
  });

  const applyProgress = useCallback((p: number) => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card || !section.hasAttribute("data-grow")) return;

    const m = metricsRef.current;
    const { W, H, y0, w0, x1, w1, t1, h1, R } = m;
    if (!W) return;

    const tRaw = clamp01(p / 0.78);
    const x =
      tRaw < 0.5
        ? 4 * tRaw * tRaw * tRaw
        : 1 - Math.pow(-2 * tRaw + 2, 3) / 2;
    const y = 1 - Math.pow(1 - x, 1.6);

    const topPx = lerp(y0, t1, x);
    const bottomY = lerp(H + 40, t1 + h1, x);
    const curW = lerp(w0, w1, y);
    const curLeft = lerp((W - w0) / 2, x1, y);
    const leftRound = Math.round(curLeft);
    const rightBound = Math.round(curLeft + curW);

    card.style.clipPath = `inset(${Math.round(topPx)}px ${W - rightBound}px ${Math.round(
      H + 60 - bottomY
    )}px ${leftRound}px round ${R}px)`;

    if (ruleRef.current) {
      ruleRef.current.style.opacity = String(1 - clamp01((p - 0.12) / 0.14));
    }

    let wordT = easeOutCubic(clamp01(p / 0.6));
    if (topPx < m.rowBot && (m.dxA > 0 || m.dxS < 0)) {
      const tLeft = m.dxA > 0 ? (leftRound + 14 - m.aL) / m.dxA : 0;
      const tRight =
        m.dxS < 0 ? -((m.sR - (leftRound + curW - 14)) / m.dxS) : 0;
      const collideT = Math.max(tLeft, tRight);
      if (collideT > wordT) {
        wordT = Math.min(1, collideT);
      }
    }

    const fadeAt = (threshold: number) =>
      smoothstep(clamp01((topPx - threshold) / 90));
    const wordsAlpha = Math.min(
      1 - smoothstep(clamp01((wordT - 0.65) / 0.35)),
      fadeAt(m.rowBot)
    );

    applyWordVisual(
      leftWordRef.current,
      wordsAlpha,
      `${(m.dxA * wordT).toFixed(1)}px 0`
    );
    applyWordVisual(
      rightWordRef.current,
      wordsAlpha,
      `${(m.dxS * wordT).toFixed(1)}px 0`
    );
    applyWordVisual(logoRef.current, fadeAt(m.logoBot), undefined, false);

    if (contentRef.current) {
      const midOffset = (topPx + Math.min(bottomY, H)) / 2 - (t1 + h1 / 2);
      contentRef.current.style.translate = `-50% ${midOffset.toFixed(1)}px`;
    }

    const hasTag = revealNodesRef.current[0]?.classList.contains("ct-tag") ? 1 : 0;
    const spanWindow = 1 - 0.55 - 0.24;

    revealNodesRef.current.forEach((node, idx) => {
      const itemProgress = easeOutCubic(
        clamp01((x - 0.55 - 0.08 * Math.max(0, idx - hasTag)) / spanWindow)
      );
      node.style.opacity = itemProgress.toFixed(3);
      node.style.translate = `0 ${((1 - itemProgress) * 24).toFixed(1)}px`;
      node.style.filter =
        itemProgress > 0.995
          ? ""
          : `blur(${((1 - itemProgress) * 8).toFixed(2)}px)`;
      node.style.visibility = itemProgress > 0.02 ? "visible" : "hidden";
    });

    section.toggleAttribute("data-reveal", x >= 0.57);
    section.toggleAttribute("data-grown", x >= 0.995);

    if (!window.__scorpioCtaReady && x >= 0.63 + 0.6 * spanWindow) {
      window.__scorpioCtaReady = true;
      setCtaReady(true);
    }
  }, []);

  const measure = useCallback(() => {
    const stage = stageRef.current;
    const brand = brandRef.current;
    const leftWord = leftWordRef.current;
    const rightWord = rightWordRef.current;
    const logo = logoRef.current;
    const rule = ruleRef.current;
    if (!stage || !brand || !leftWord || !rightWord || !rule) return;

    const stageRect = stage.getBoundingClientRect();
    const brandRect = brand.getBoundingClientRect();
    const bLeft = brandRect.left - stageRect.left;
    const bTop = brandRect.top - stageRect.top;

    const aL = bLeft + leftWord.offsetLeft;
    const aR = aL + leftWord.offsetWidth;
    const sL = bLeft + rightWord.offsetLeft;
    const sR = sL + rightWord.offsetWidth;

    const centerX = bLeft + brandRect.width / 2;
    const gapMargin = logo ? 0.12 * logo.offsetWidth : 18;
    const lL = logo ? bLeft + logo.offsetLeft : centerX;
    const lR = logo ? lL + logo.offsetWidth : centerX;
    const logoBot = logo
      ? bTop + logo.offsetTop + logo.offsetHeight
      : bTop + brand.offsetHeight;

    const W = stage.clientWidth;
    const H = stage.clientHeight;
    const compact = W < 1024;

    const header = document.querySelector<HTMLElement>(".site-header");
    const headerBottom = header
      ? header.getBoundingClientRect().bottom
      : 88;
    const sidePad = W >= 640 ? 24 : 12;
    const w1 = Math.min(1280, W) - 2 * sidePad;
    const x1 = (W - w1) / 2;
    const t1 = Math.max(88, Math.round(headerBottom)) + 28;
    const h1 = Math.max(240, H - t1 - 28);
    const y0 = rule.getBoundingClientRect().bottom - stageRect.top + 48;

    metricsRef.current = {
      aL,
      sR,
      dxA: Math.max(0, lL - gapMargin - aR),
      dxS: Math.min(0, lR + gapMargin - sL),
      rowBot: bTop + brand.offsetHeight,
      logoBot,
      W,
      H,
      y0,
      w0: brandRect.width * (compact ? 0.6 : 0.34),
      x1,
      w1,
      t1,
      h1,
      R: compact ? 28 : 40,
    };

    sectionRef.current?.style.setProperty("--bc-w1", `${w1.toFixed(1)}px`);
    sectionRef.current?.style.setProperty("--bc-h1", `${h1.toFixed(1)}px`);
    sectionRef.current?.style.setProperty("--bc-t1", `${t1.toFixed(1)}px`);
    sectionRef.current?.style.setProperty(
      "--bc-x1",
      `${(x1 + w1 / 2).toFixed(1)}px`
    );

    applyProgress(springProgress.get());
  }, [applyProgress, springProgress]);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!section || !card || !stage) return;

    revealNodesRef.current = Array.from(
      section.querySelectorAll<HTMLElement>(
        ".bc-content .ct-tag, .bc-content .ct-line, .bc-content .ct-text, .bc-content .ct-actions"
      )
    );

    section.toggleAttribute("data-grow", !disableGrow);

    if (disableGrow) {
      window.__scorpioCtaReady = true;
      setCtaReady(true);
      card.style.clipPath = "";
      [
        leftWordRef.current,
        rightWordRef.current,
        logoRef.current,
        contentRef.current,
        ...revealNodesRef.current,
      ].forEach((el) => {
        if (!el) return;
        el.style.translate = "";
        el.style.opacity = "";
        el.style.filter = "";
        el.style.scale = "";
        el.style.visibility = "";
      });
      if (ruleRef.current) ruleRef.current.style.opacity = "";
    }

    measure();
    let measureRaf = 0;
    const ro = new ResizeObserver(() => {
      if (!measureRaf) {
        measureRaf = window.requestAnimationFrame(() => {
          measureRaf = 0;
          measure();
        });
      }
    });
    ro.observe(stage);
    document.fonts?.ready.then(measure).catch(() => {});

    const io = new IntersectionObserver(([entry]) => {
      section.toggleAttribute("data-paused", !entry?.isIntersecting);
    });
    io.observe(stage);

    return () => {
      if (measureRaf) window.cancelAnimationFrame(measureRaf);
      ro.disconnect();
      io.disconnect();
    };
  }, [disableGrow, measure]);

  useMotionValueEvent(springProgress, "change", (latest) => {
    applyProgress(latest);
  });

  const handleKeyboardReveal = () => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const top = section.getBoundingClientRect().top + window.scrollY;
    const targetY = top + (track.offsetHeight - window.innerHeight) * 0.84;
    window.scrollTo({ top: targetY, behavior: "auto" });

    let tries = 0;
    const tryFocus = () => {
      springProgress.jump(scrollYProgress.get());
      const firstLink = section.querySelector<HTMLAnchorElement>(".bc-card a");
      if (firstLink && getComputedStyle(firstLink).visibility === "visible") {
        firstLink.focus();
      } else if (++tries < 40) {
        window.setTimeout(tryFocus, 30);
      }
    };
    window.requestAnimationFrame(tryFocus);
  };

  const titleId = `${id}-final-title`;
  const isExternalSecondary = secondaryCtaHref.startsWith("http");

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={titleId}
      className="bc"
      data-cta-zone="true"
    >
      <div ref={trackRef} className="bc-track">
        <div ref={stageRef} className="bc-stage">
          <div className="bc-head al-wrap">
            <div
              ref={brandRef}
              className="bc-brand"
              role="img"
              aria-label={`${brandLeft} ${brandRight}`}
            >
              <span ref={leftWordRef} className="bc-word" aria-hidden="true">
                {brandLeft}
              </span>
              {showLogo && (
                <span ref={logoRef} className="bc-logo" aria-hidden="true">
                  <span className="bc-spin">
                    <span className="bc-face">
                      <Scorpio3DEmblem faceId={`${uid}-f`} />
                    </span>
                    <span className="bc-face bc-back">
                      <Scorpio3DEmblem faceId={`${uid}-b`} />
                    </span>
                  </span>
                </span>
              )}
              <span ref={rightWordRef} className="bc-word" aria-hidden="true">
                {brandRight}
              </span>
            </div>

            <div ref={ruleRef} className="bc-rule">
              <span>{ruleLeft}</span>
              <span className="bc-hair" aria-hidden="true" />
              <span>{ruleRight}</span>
            </div>
          </div>

          <div ref={cardRef} className="bc-card on-dark">
            <button
              type="button"
              className="bc-enter visually-hidden"
              onFocus={handleKeyboardReveal}
              onClick={handleKeyboardReveal}
            >
              Show contact options
            </button>

            <div ref={contentRef} className="bc-content">
              <div className="al-wrap ct-top">
                <ClientPileTag
                  label={tagLabel}
                  more={tagMore}
                  reduced={prefersReduced}
                />

                <h2
                  id={titleId}
                  className="ct-title"
                  aria-label={`${headingLine1} ${headingLine2Prefix} ${rotatingWords[0] || "rank it."}`}
                >
                  <span className="ct-line">{headingLine1}</span>{" "}
                  <span className="ct-line">
                    {headingLine2Prefix}{" "}
                    <RotatingWord
                      words={rotatingWords}
                      ready={ctaReady}
                      reduced={prefersReduced}
                    />
                  </span>
                </h2>

                <div className="ct-side">
                  <p className="ct-text">{bodyText}</p>

                  <div className="ct-actions">
                    <a
                      href={primaryCtaHref}
                      className="bc-cta-split"
                      data-cta="get-quote"
                    >
                      <span className="bc-cta-pill">{primaryCtaLabel}</span>
                      <span className="bc-cta-circle" aria-hidden="true">
                        <ArrowRight size={20} strokeWidth={1.75} />
                      </span>
                    </a>

                    <a
                      href={secondaryCtaHref}
                      target={isExternalSecondary ? "_blank" : undefined}
                      rel={isExternalSecondary ? "noopener noreferrer" : undefined}
                      className="bc-cta-secondary"
                      data-cta="send-message"
                    >
                      <span>{secondaryCtaLabel}</span>
                      {isExternalSecondary && (
                        <span className="visually-hidden">
                          {" "}
                          (opens in a new tab)
                        </span>
                      )}
                      <ArrowRight size={18} strokeWidth={2} aria-hidden="true" />
                      <span className="bc-cta-underline" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {stripSlot}
    </section>
  );
}
