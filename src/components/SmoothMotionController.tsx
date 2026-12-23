"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function SmoothMotionController() {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let lenis: Lenis | null = null;
    let rafCallback: ((time: number) => void) | null = null;
    let onSplashEndLenis: (() => void) | null = null;

    if (!reducedMotion) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      if (document.documentElement.classList.contains("splash-active")) {
        lenis.stop();
        onSplashEndLenis = () => {
          lenis?.start();
          ScrollTrigger.refresh();
        };
        window.addEventListener("scorpio:splash-end", onSplashEndLenis, {
          once: true,
        });
      }

      lenis.on("scroll", ScrollTrigger.update);

      rafCallback = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafCallback);
      gsap.ticker.lagSmoothing(0);
    }

    const onAnchorClick = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest("a[href^='#']");
      if (!target) return;
      const hash = target.getAttribute("href");
      if (!hash || hash === "#") return;
      const dest = document.querySelector(hash);
      if (!dest) return;

      event.preventDefault();
      if (lenis) {
        lenis.scrollTo(dest as HTMLElement, { offset: -20 });
      } else {
        dest.scrollIntoView({ behavior: "auto" });
      }
      if (hash === "#main-content" || dest.getAttribute("tabindex") === "-1") {
        (dest as HTMLElement).focus({ preventScroll: true });
      }
      window.history.replaceState(null, "", hash);
    };
    document.addEventListener("click", onAnchorClick);

    const ctx = gsap.context(() => {
      const progressBar = document.querySelector(".scroll-progress-line");
      if (progressBar) {
        gsap.to(progressBar, {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
        });
      }

      if (!reducedMotion) {
        const trackFill = document.querySelector(".process-track-fill");
        if (trackFill) {
          gsap.fromTo(
            trackFill,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: "#process",
                start: "top 65%",
                end: "bottom 75%",
                scrub: 0.4,
              },
            }
          );
        }

        const revealItems = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        revealItems.forEach((el) => {
          gsap.fromTo(
            el,
            { y: 18, opacity: 0.92 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              ease: "power3.out",
              scrollTrigger: {
                trigger: el,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      }
    });

    return () => {
      document.removeEventListener("click", onAnchorClick);
      if (onSplashEndLenis) {
        window.removeEventListener("scorpio:splash-end", onSplashEndLenis);
      }
      ctx.revert();
      if (rafCallback) gsap.ticker.remove(rafCallback);
      lenis?.destroy();
    };
  }, []);

  return <div className="scroll-progress-line" aria-hidden="true" />;
}
