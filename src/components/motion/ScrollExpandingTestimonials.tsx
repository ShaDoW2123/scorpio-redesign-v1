"use client";

import { KeyboardEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  roleAndCompany: string;
  avatarSrc?: string;
  initials?: string;
  projectHref?: string;
  projectLabel?: string;
}

export interface ScrollExpandingTestimonialsProps {
  id?: string;
  eyebrow?: string;
  testimonials: TestimonialItem[];
  onSelectProject?: () => void;
}

const remap = (val: number, min: number, max: number) =>
  Math.max(0, Math.min(1, (val - min) / Math.max(0.0001, max - min)));

const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

function getInitials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function ScrollExpandingTestimonials({
  id = "proof",
  eyebrow = "VERIFIED FEEDBACK",
  testimonials,
  onSelectProject,
}: ScrollExpandingTestimonialsProps) {
  const prefersReduced = useReducedMotion() ?? false;
  const [activeIdx, setActiveIdx] = useState(0);
  const [compactViewport, setCompactViewport] = useState(false);

  const runwayRef = useRef<HTMLElement | null>(null);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const openQuoteRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLParagraphElement | null>(null);
  const quoteWrapRef = useRef<HTMLDivElement | null>(null);
  const authorRef = useRef<HTMLDivElement | null>(null);
  const controlsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const checkWidth = () => {
      setCompactViewport(window.innerWidth < 768);
    };
    checkWidth();
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  useEffect(() => {
    const runway = runwayRef.current;
    const card = cardRef.current;
    if (!runway || !card) return;

    const applyStage = (rawP: number) => {
      const p = Math.max(0, Math.min(1, rawP));
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 820;

      // Stage 1 & 2: Asymmetric aspect expansion
      const wProg = easeInOutCubic(remap(p, 0.0, 0.68));
      const hProg = easeInOutCubic(remap(p, 0.06, 0.72));

      const startW = vw < 640 ? 116 : 142;
      const targetW = Math.min(1040, vw - 48);
      const startH = 142;
      const targetH = Math.min(540, Math.max(460, vh * 0.68));

      const w = startW + (targetW - startW) * wProg;
      const h = startH + (targetH - startH) * hProg;
      const radius = 30 + 4 * wProg;

      card.style.width = `${w.toFixed(1)}px`;
      card.style.height = `${h.toFixed(1)}px`;
      card.style.borderRadius = `${radius.toFixed(1)}px`;

      // Stage 2 & 3: Opening quote mark glides from center -> upper-left + desaturates amber -> charcoal
      if (openQuoteRef.current) {
        const moveT = easeInOutCubic(remap(p, 0.02, 0.72));
        const colT = easeInOutCubic(remap(p, 0.36, 0.76));

        const targetOffsetX = Math.max(-440, -(targetW * 0.5 - 64));
        const targetOffsetY = -(targetH * 0.5 - 78);
        const qx = targetOffsetX * moveT;
        const qy = targetOffsetY * moveT;
        const scale = 1 - 0.12 * moveT;

        // Luminous amber rgb(245, 158, 45) -> subtle charcoal rgb(56, 56, 56)
        const r = Math.round(245 + (56 - 245) * colT);
        const g = Math.round(158 + (56 - 158) * colT);
        const b = Math.round(45 + (56 - 45) * colT);

        openQuoteRef.current.style.transform = `translate3d(calc(-50% + ${qx.toFixed(
          1
        )}px), calc(-50% + ${qy.toFixed(1)}px), 0) scale(${scale.toFixed(3)})`;
        openQuoteRef.current.style.color = `rgb(${r}, ${g}, ${b})`;
      }

      // Stage 4: Staggered inner copy layers
      const revealLayer = (
        el: HTMLElement | null,
        minP: number,
        maxP: number,
        interactiveThreshold?: number
      ) => {
        if (!el) return;
        const lt = easeOutQuart(remap(p, minP, maxP));
        el.style.opacity = `${lt.toFixed(3)}`;
        el.style.transform = `translate3d(0, ${(18 * (1 - lt)).toFixed(1)}px, 0)`;
        el.style.filter =
          lt < 0.99 ? `blur(${((1 - lt) * 4).toFixed(2)}px)` : "none";
        if (interactiveThreshold !== undefined) {
          el.style.pointerEvents = p > interactiveThreshold ? "auto" : "none";
        }
      };

      revealLayer(eyebrowRef.current, 0.65, 0.81);
      revealLayer(quoteWrapRef.current, 0.7, 0.87);
      revealLayer(authorRef.current, 0.77, 0.92);
      revealLayer(controlsRef.current, 0.82, 0.97, 0.84);
    };

    if (prefersReduced || compactViewport) {
      applyStage(1);
      if (compactViewport) {
        card.style.width = "100%";
        card.style.height = "auto";
      }
      return;
    }

    let currentP = 0;
    let inView = false;
    let rafId = 0;

    const getTargetP = () => {
      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 820;
      // Start morphing as soon as runway enters mid-lower viewport; settle by sticky end
      const startTop = vh * 0.68;
      const endTop = -(rect.height - vh * 0.92);
      const span = Math.max(1, startTop - endTop);
      return Math.max(0, Math.min(1, (startTop - rect.top) / span));
    };

    const tick = () => {
      const targetP = getTargetP();
      currentP += (targetP - currentP) * 0.36;
      if (Math.abs(targetP - currentP) < 0.001) {
        currentP = targetP;
      }
      applyStage(currentP);
      if (inView || Math.abs(targetP - currentP) > 0.001) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const ensureLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) ensureLoop();
      },
      { rootMargin: "150px" }
    );
    io.observe(runway);

    const onScroll = () => {
      if (inView) ensureLoop();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    applyStage(getTargetP());
    ensureLoop();

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [compactViewport, prefersReduced]);

  const active = testimonials[activeIdx] || testimonials[0];
  if (!active) return null;

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let next: number | null = null;
    if (e.key === "ArrowRight") next = (idx + 1) % testimonials.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + testimonials.length) % testimonials.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = testimonials.length - 1;

    if (next !== null) {
      e.preventDefault();
      setActiveIdx(next);
      document
        .getElementById(`expanding-testimonial-tab-${testimonials[next].id}`)
        ?.focus();
    }
  };

  return (
    <section
      ref={runwayRef}
      id={id}
      className={`motion-testimonial-runway ${
        compactViewport || prefersReduced ? "is-compact" : ""
      }`}
      aria-labelledby={`${id}-heading`}
    >
      <div className="motion-testimonial-sticky">
        <div
          ref={cardRef}
          className="motion-testimonial-card"
        >
          {/* Floating Opening Quote Mark (glides center -> upper-left + desaturates) */}
          <div
            ref={openQuoteRef}
            className="motion-testimonial-open-quote"
            aria-hidden="true"
          >
            <svg width="46" height="36" viewBox="0 0 46 36" fill="currentColor">
              <path d="M18.6 0H7.8L0 18.6V36H18.6V17.4H9.9L18.6 0ZM44.4 0H33.6L25.8 18.6V36H44.4V17.4H35.7L44.4 0Z" />
            </svg>
          </div>

          <div className="motion-testimonial-content">
            <p
              ref={eyebrowRef}
              id={`${id}-heading`}
              className="motion-testimonial-eyebrow"
            >
              {eyebrow}
            </p>

            <div ref={quoteWrapRef} className="motion-testimonial-quote-stage">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={active.id}
                  id={`expanding-testimonial-panel-${active.id}`}
                  role="tabpanel"
                  aria-labelledby={`expanding-testimonial-tab-${active.id}`}
                  className="motion-testimonial-quote"
                  initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span>“{active.quote}”</span>
                  <svg
                    className="motion-testimonial-close-quote"
                    width="34"
                    height="26"
                    viewBox="0 0 46 36"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M27.4 36H38.2L46 17.4V0H27.4V18.6H36.1L27.4 36ZM1.6 36H12.4L20.2 17.4V0H1.6V18.6H10.3L1.6 36Z" />
                  </svg>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            <div ref={authorRef} className="motion-testimonial-author-meta">
              <span className="motion-testimonial-author-name">
                {active.authorName}
              </span>
              <span aria-hidden="true">·</span>
              <span>{active.roleAndCompany}</span>
            </div>

            <div ref={controlsRef} className="motion-testimonial-controls">
              <div
                role="tablist"
                aria-label="Select client testimonial"
                className="motion-testimonial-pills"
              >
                {testimonials.map((item, idx) => {
                  const selected = idx === activeIdx;
                  const initials = item.initials || getInitials(item.authorName);
                  return (
                    <button
                      key={item.id}
                      id={`expanding-testimonial-tab-${item.id}`}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      aria-controls={`expanding-testimonial-panel-${item.id}`}
                      tabIndex={selected ? 0 : -1}
                      onClick={() => setActiveIdx(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`motion-client-pill ${
                        selected ? "is-active" : ""
                      }`}
                    >
                      <span className="motion-client-avatar" aria-hidden="true">
                        {item.avatarSrc ? (
                          <img src={item.avatarSrc} alt="" />
                        ) : (
                          <span>{initials}</span>
                        )}
                      </span>
                      <span className="motion-client-pill-label">
                        {item.authorName}
                      </span>
                    </button>
                  );
                })}
              </div>

              {active.projectHref && (
                <a
                  href={active.projectHref}
                  onClick={onSelectProject}
                  className="motion-testimonial-project-link"
                >
                  <span>{active.projectLabel || "Request a similar campaign"}</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
