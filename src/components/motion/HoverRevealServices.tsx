"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { ArrowRight } from "lucide-react";
import { ScorpioMark } from "@/components/ScorpioMark";

export interface ServiceRowItem {
  index: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  highlightedTag?: string;
  previewVisual?: React.ReactNode | string;
  thumbVisual?: React.ReactNode | string;
  href?: string;
}

export interface HoverRevealServicesProps {
  id?: string;
  eyebrow?: string;
  eyebrowIcon?: React.ReactNode;
  heading: string;
  subheading: string;
  ctaLabel?: string;
  ctaHref?: string;
  services: ServiceRowItem[];
  cursorLabel?: string;
  onSelectService?: (service: ServiceRowItem) => void;
  footerSlot?: React.ReactNode;
}

interface RowMotionState {
  hovering: boolean;
  targetDx: number;
  currentDx: number;
  targetRot: number;
  currentRot: number;
  lastX: number;
}

export function HoverRevealServices({
  id = "services",
  eyebrow = "SERVICES",
  eyebrowIcon,
  heading,
  subheading,
  ctaLabel,
  ctaHref = "#quote",
  services,
  cursorLabel = "View",
  onSelectService,
  footerSlot,
}: HoverRevealServicesProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pvRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const rowStates = useRef<RowMotionState[]>(
    services.map(() => ({
      hovering: false,
      targetDx: 0,
      currentDx: 0,
      targetRot: -2,
      currentRot: -2,
      lastX: 0,
    }))
  );

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [mounted, setMounted] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const cursorState = useRef({
    active: false,
    pressed: false,
    targetX: -200,
    targetY: -200,
    currentX: -200,
    currentY: -200,
    scale: 0,
    inView: true,
  });

  useEffect(() => {
    setMounted(true);
    const fine =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setFinePointer(fine);
  }, []);

  useEffect(() => {
    rowStates.current = services.map(() => ({
      hovering: false,
      targetDx: 0,
      currentDx: 0,
      targetRot: -2,
      currentRot: -2,
      lastX: 0,
    }));
  }, [services]);

  useEffect(() => {
    if (!finePointer) return;
    const wrap = wrapRef.current;
    if (!wrap) return;

    const io = new IntersectionObserver(
      (entries) => {
        cursorState.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "150px" }
    );
    io.observe(wrap);

    let rafId = 0;
    const tick = () => {
      const c = cursorState.current;
      const targetScale = c.active ? (c.pressed ? 0.86 : 1) : 0;
      c.currentX += (c.targetX - c.currentX) * 0.2;
      c.currentY += (c.targetY - c.currentY) * 0.2;
      c.scale += (targetScale - c.scale) * 0.24;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${c.currentX.toFixed(
          1
        )}px, ${c.currentY.toFixed(
          1
        )}px, 0) translate3d(-50%, -50%, 0) scale(${c.scale.toFixed(3)})`;
        cursorRef.current.style.opacity = c.scale > 0.03 ? "1" : "0";
      }

      let anyRowSettling = false;
      rowStates.current.forEach((rs, idx) => {
        rs.currentDx += (rs.targetDx - rs.currentDx) * 0.14;
        rs.currentRot += (rs.targetRot - rs.currentRot) * 0.14;
        if (!rs.hovering) {
          rs.targetDx *= 0.86;
          rs.targetRot += (-2 - rs.targetRot) * 0.14;
        }
        if (
          rs.hovering ||
          Math.abs(rs.currentDx) > 0.04 ||
          Math.abs(rs.currentRot + 2) > 0.04
        ) {
          anyRowSettling = true;
        }
        const el = pvRefs.current[idx];
        if (el) {
          el.style.setProperty("--pv-dx", `${rs.currentDx.toFixed(2)}px`);
          el.style.setProperty("--pv-rot", `${rs.currentRot.toFixed(2)}deg`);
        }
      });

      if (c.inView && (c.active || c.scale > 0.015 || anyRowSettling)) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wakeLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    const handleScrollReset = () => {
      const c = cursorState.current;
      const box = wrap.getBoundingClientRect();
      const outside =
        c.targetY < box.top ||
        c.targetY > box.bottom ||
        c.targetX < box.left ||
        c.targetX > box.right ||
        box.bottom < 0 ||
        box.top > window.innerHeight;
      if (outside && (c.active || c.scale > 0.02)) {
        c.active = false;
        c.pressed = false;
        setActiveIdx(null);
        rowStates.current.forEach((rs) => {
          rs.hovering = false;
          rs.targetDx = 0;
          rs.targetRot = -2;
        });
        wakeLoop();
      }
    };

    window.addEventListener("hover-services-wake", wakeLoop);
    window.addEventListener("scroll", handleScrollReset, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("hover-services-wake", wakeLoop);
      window.removeEventListener("scroll", handleScrollReset);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [finePointer]);

  const positionPeekInGap = (idx: number) => {
    const rowEl = rowRefs.current[idx];
    const pvEl = pvRefs.current[idx];
    if (!rowEl || !pvEl) return;

    const rowRect = rowEl.getBoundingClientRect();
    const titleEl = rowEl.querySelector<HTMLElement>(".svc-title");
    const subEl = rowEl.querySelector<HTMLElement>(".svc-sub");
    const bodyEl = rowEl.querySelector<HTMLElement>(".svc-body");
    if (!titleEl || !bodyEl) return;

    const titleRight = Math.max(
      titleEl.getBoundingClientRect().right,
      subEl ? subEl.getBoundingClientRect().right : 0
    );
    const bodyLeft = bodyEl.getBoundingClientRect().left;
    const pvW = 180;
    const gapStart = titleRight - rowRect.left + 20;
    const gapEnd = bodyLeft - rowRect.left - 18;
    const centeredX =
      gapEnd - gapStart >= pvW
        ? gapStart + (gapEnd - gapStart - pvW) * 0.5
        : Math.max(gapStart, bodyLeft - rowRect.left - pvW - 22);

    pvEl.style.setProperty("--pv-x", `${Math.round(centeredX)}px`);
  };

  const handleRowPointerEnter = (
    idx: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    setActiveIdx(idx);
    positionPeekInGap(idx);

    const rs = rowStates.current[idx];
    if (rs) {
      rs.hovering = true;
      rs.lastX = e.clientX;
    }
    if (finePointer) {
      cursorState.current.active = true;
      cursorState.current.targetX = e.clientX;
      cursorState.current.targetY = e.clientY;
      window.dispatchEvent(new CustomEvent("hover-services-wake"));
    }
  };

  const handleRowPointerMove = (
    idx: number,
    e: React.PointerEvent<HTMLElement>
  ) => {
    const rs = rowStates.current[idx];
    if (!rs || !finePointer) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const normX = Math.max(
      -1,
      Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2)
    );
    const velX = Math.max(-16, Math.min(16, e.clientX - rs.lastX));
    rs.lastX = e.clientX;
    rs.targetDx = normX * 14;
    rs.targetRot = Math.max(-6.5, Math.min(2.5, -2 + normX * 1.8 + velX * 0.2));

    cursorState.current.active = true;
    cursorState.current.targetX = e.clientX;
    cursorState.current.targetY = e.clientY;
  };

  const handleRowPointerLeave = (idx: number) => {
    setActiveIdx((prev) => (prev === idx ? null : prev));
    const rs = rowStates.current[idx];
    if (rs) {
      rs.hovering = false;
      rs.targetDx = 0;
      rs.targetRot = -2;
    }
  };

  return (
    <section
      id={id}
      className="section-shell motion-services-section"
      aria-labelledby={`${id}-heading`}
    >
      <div className="container-wide">
        <div className="section-header-split">
          <div>
            {eyebrow && (
              <div className="motion-eyebrow-row">
                {eyebrowIcon || (
                  <ScorpioMark size={20} variant="brand" />
                )}
                <span className="motion-eyebrow">{eyebrow}</span>
              </div>
            )}
            <h2
              id={`${id}-heading`}
              className="section-heading motion-services-h2"
            >
              {heading}
            </h2>
          </div>

          <div className="section-header-aside">
            <p className="section-lead">{subheading}</p>
            {ctaLabel && ctaHref && (
              <a href={ctaHref} className="inline-action-link">
                <span>{ctaLabel}</span>
                <ArrowRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div
          ref={wrapRef}
          className="svc-wrap"
          onPointerEnter={(e) => {
            if (finePointer) {
              cursorState.current.active = true;
              cursorState.current.targetX = e.clientX;
              cursorState.current.targetY = e.clientY;
            }
          }}
          onPointerLeave={() => {
            setActiveIdx(null);
            cursorState.current.active = false;
            cursorState.current.pressed = false;
          }}
          onPointerDown={() => {
            cursorState.current.pressed = true;
          }}
          onPointerUp={() => {
            cursorState.current.pressed = false;
          }}
        >
          <ul
            className="svc-list"
            data-hover={activeIdx !== null ? "true" : undefined}
          >
            {services.map((svc, idx) => {
              const isActive = activeIdx === idx;
              const thumbVisual = svc.thumbVisual ?? svc.previewVisual;

              return (
                <li
                  key={`${svc.index}-${svc.title}`}
                  className="svc-item"
                  onPointerEnter={(e) => handleRowPointerEnter(idx, e)}
                  onPointerMove={(e) => handleRowPointerMove(idx, e)}
                  onPointerLeave={() => handleRowPointerLeave(idx)}
                >
                  <a
                    ref={(el) => {
                      rowRefs.current[idx] = el;
                    }}
                    href={svc.href || ctaHref}
                    onClick={() => onSelectService?.(svc)}
                    className="svc-row"
                    data-active={isActive ? "true" : undefined}
                    aria-label={`${svc.title} — ${svc.subtitle}`}
                  >
                    <span className="svc-num">{svc.index}</span>

                    <span className="svc-head">
                      <span className="svc-title">{svc.title}</span>
                      <span className="svc-sub">{svc.subtitle}</span>
                    </span>

                    <span className="svc-body">
                      <span className="svc-text">{svc.description}</span>
                      <span className="svc-tags">
                        {svc.tags.map((tag) => {
                          const isLime = svc.highlightedTag === tag;
                          return (
                            <span
                              key={tag}
                              className={`svc-tag ${
                                isLime ? "svc-tag-lime" : ""
                              }`}
                            >
                              {tag}
                            </span>
                          );
                        })}
                      </span>
                    </span>

                    <span className="svc-media" aria-hidden="true">
                      <span className="svc-btn">
                        <ArrowRight size={20} strokeWidth={1.8} />
                      </span>
                      {thumbVisual && (
                        <span className="svc-thumb">
                          <span className="svc-visual">
                            {typeof thumbVisual === "string" ? (
                              <img src={thumbVisual} alt="" loading="lazy" />
                            ) : (
                              thumbVisual
                            )}
                          </span>
                        </span>
                      )}
                    </span>
                  </a>

                  {svc.previewVisual && (
                    <span
                      ref={(el) => {
                        pvRefs.current[idx] = el;
                      }}
                      className="svc-pv"
                      data-show={isActive ? "true" : undefined}
                      aria-hidden="true"
                    >
                      <span className="svc-pv-card">
                        <span className="svc-visual">
                          {typeof svc.previewVisual === "string" ? (
                            <img
                              src={svc.previewVisual}
                              alt=""
                              loading="lazy"
                            />
                          ) : (
                            svc.previewVisual
                          )}
                        </span>
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {footerSlot}
      </div>

      {mounted &&
        finePointer &&
        createPortal(
          <div
            ref={cursorRef}
            className="svc-cursor-dot"
            aria-hidden="true"
          >
            <span>{cursorLabel}</span>
          </div>,
          document.body
        )}
    </section>
  );
}
