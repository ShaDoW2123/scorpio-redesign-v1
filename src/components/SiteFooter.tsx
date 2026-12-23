"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/scorpio";
import { ParticleFooterText } from "@/components/motion/ParticleFooterText";
import { ScorpioFullLogo } from "@/components/ScorpioFullLogo";

interface SiteFooterProps {
  variant?: "home" | "subpage";
}

function ScorpioFooterEmblem() {
  return (
    <a href="/" className="ft-logo-card" aria-label="Scorpio Technologies home">
      <ScorpioFullLogo
        width={216}
        oxbloodColor="#c23c46"
        amberColor="#f59e2d"
        taglineColor="#d4d4d4"
      />
    </a>
  );
}

export function SiteFooter({ variant = "subpage" }: SiteFooterProps) {
  const shellRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const shell = shellRef.current;
    const inner = innerRef.current;
    if (!shell || !inner) return;

    const docEl = document.documentElement;
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let shellTop = 0;
    let range = 1;
    let maxShift = 0;
    let rafId = 0;
    let inFooter = false;

    const updateFrame = () => {
      rafId = 0;
      const vh = window.innerHeight;
      const nextInFooter = shellTop - window.scrollY < 0.3 * vh;
      if (nextInFooter !== inFooter) {
        inFooter = nextInFooter;
        docEl.toggleAttribute("data-in-footer", inFooter);
      }

      if (isReduced) return;
      const progress = Math.min(
        1,
        Math.max(0, (window.scrollY + vh - shellTop) / range)
      );
      inner.style.transform = `translate3d(0, ${(
        -maxShift *
        (1 - progress)
      ).toFixed(1)}px, 0)`;
    };

    const scheduleFrame = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateFrame);
    };

    const measure = () => {
      const rect = shell.getBoundingClientRect();
      shellTop = rect.top + window.scrollY;
      range = Math.max(1, Math.min(rect.height, window.innerHeight));
      maxShift = (window.innerWidth < 640 ? 0.3 : 0.45) * inner.offsetHeight;
      scheduleFrame();
    };

    const ro = new ResizeObserver(measure);
    ro.observe(shell);
    const mainEl = document.getElementById("main-content");
    if (mainEl) ro.observe(mainEl);

    window.addEventListener("resize", measure);
    window.addEventListener("scroll", scheduleFrame, { passive: true });
    measure();

    return () => {
      window.cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", scheduleFrame);
      inner.style.transform = "";
      docEl.removeAttribute("data-in-footer");
    };
  }, []);

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  return (
    <div ref={shellRef} className="ft-shell" data-cta-zone="true">
      <footer className="ft on-dark" aria-label="Footer">
        <div ref={innerRef} className="ft-inner">
          <div className="ft-grid" aria-hidden="true" />

          <div className="al-wrap ft-top">
            <div className="ft-cols">
              <div className="ft-col ft-brand">
                <ScorpioFooterEmblem />
                <p className="ft-brand-name">
                  Scorpio · Digital Marketing Studio
                </p>
                <p className="ft-meta">
                  ©2026 · Chennai / Bhubaneswar / Worldwide
                </p>
              </div>

              <div className="ft-col">
                <h2 className="ft-label">
                  {variant === "home" ? "Studio" : "Explore"}
                </h2>
                <ul className="ft-list">
                  <li>
                    <a className="ft-link" href="/work">
                      <span className="ft-link-text">Work</span>
                    </a>
                  </li>
                  <li>
                    <a className="ft-link" href="/seo-services-in-chennai">
                      <span className="ft-link-text">Services</span>
                    </a>
                  </li>
                  <li>
                    <a className="ft-link" href="/about">
                      <span className="ft-link-text">About</span>
                    </a>
                  </li>
                  <li>
                    <a className="ft-link" href="/contact">
                      <span className="ft-link-text">Contact</span>
                    </a>
                  </li>
                  <li>
                    <a className="ft-link" href="/blog">
                      <span className="ft-link-text">Insights</span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="ft-col">
                <h2 className="ft-label">Connect</h2>
                <ul className="ft-list">
                  {COMPANY_INFO.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        className="ft-link"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="ft-link-text">
                          {s.label === "X (Twitter)" ? "X" : s.label}
                        </span>
                        <span aria-hidden="true" className="ft-arrow">
                          ↗
                        </span>
                        <span className="visually-hidden">
                          {" "}
                          (opens in a new tab)
                        </span>
                      </a>
                    </li>
                  ))}
                  <li>
                    <a
                      href={COMPANY_INFO.whatsappUrl}
                      className="ft-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span className="ft-link-text">WhatsApp</span>
                      <span aria-hidden="true" className="ft-arrow">
                        ↗
                      </span>
                      <span className="visually-hidden">
                        {" "}
                        (opens in a new tab)
                      </span>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="ft-col">
                <h2 className="ft-label">Contact</h2>
                <ul className="ft-list">
                  <li>
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="ft-link"
                    >
                      <span className="ft-link-text">{COMPANY_INFO.email}</span>
                    </a>
                  </li>
                  <li>
                    <a href="tel:+919710445243" className="ft-link">
                      <span className="ft-link-text">+91 97104 45243</span>
                    </a>
                  </li>
                  <li className="ft-cta">
                    <a
                      className="ft-cta-split"
                      href="/contact#quote"
                      data-cta="book-call"
                    >
                      <span className="ft-cta-pill">Get a free quote</span>
                      <span className="ft-cta-circle" aria-hidden="true">
                        <ArrowRight size={18} strokeWidth={1.75} />
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="ft-bottom">
              <ul className="ft-legal">
                <li>
                  <a className="ft-link" href="/website-design-in-chennai">
                    <span className="ft-link-text">Chennai Hub</span>
                  </a>
                </li>
                <li>
                  <a className="ft-link" href="/seo-services-in-bhubaneswar">
                    <span className="ft-link-text">Bhubaneswar</span>
                  </a>
                </li>
              </ul>

              <button
                type="button"
                className="ft-link ft-top-btn"
                onClick={handleBackToTop}
              >
                <span className="ft-link-text">Back to top</span>
                <span aria-hidden="true" className="ft-arrow ft-arrow-up">
                  ↑
                </span>
              </button>
            </div>
          </div>

          <ParticleFooterText text="scorpio" label={COMPANY_INFO.brandName} />
        </div>
      </footer>
    </div>
  );
}
