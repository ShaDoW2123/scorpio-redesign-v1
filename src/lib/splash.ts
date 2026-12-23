/**
 * Critical inline CSS + synchronous bootstrap for the Atlas-matched 6-column
 * curtain preloader.
 *
 * Keeping the CSS inline in <head> right before the bootstrap script eliminates
 * FOUC (giant unstyled black SVG flash) and guarantees CSS animations start on
 * the very first paint before external stylesheets finish downloading.
 */
export const SPLASH_CRITICAL_CSS = `
html.splash-active,
html.splash-active body {
  overflow: hidden !important;
  overscroll-behavior: none !important;
}
.splash-root {
  --spl-at: 1.45s;
  --spl-col: 0.72s;
  --spl-stag: 75ms;
  --spl-ease: cubic-bezier(0.65, 0, 0.35, 1);
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  height: 100dvh;
  z-index: 9999;
  cursor: pointer;
  overflow: hidden;
  pointer-events: auto;
  overscroll-behavior: none;
  touch-action: none;
  -webkit-tap-highlight-color: transparent;
}
@media (max-width: 640px) {
  .splash-root {
    --spl-col: 0.65s;
    --spl-stag: 65ms;
  }
}
.spl-cols {
  position: absolute;
  inset: 0 -6px 0 -2px;
  z-index: 1;
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  pointer-events: none;
}
.spl-col {
  position: relative;
  width: calc(100% + 2px);
  height: calc(100% + 24px);
  margin-right: -2px;
  background: #0e0e0e;
  border-radius: 0 0 24px 24px;
  will-change: transform;
  transform: translate3d(0, 0, 0);
  backface-visibility: hidden;
  animation: spl-up var(--spl-col) var(--spl-ease)
    calc(var(--spl-at) + var(--i, 0) * var(--spl-stag)) both;
}
@keyframes spl-up {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(0, -101%, 0);
  }
}
.spl-logo {
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  width: 88px;
  height: 88px;
  padding: 10px;
  border-radius: 22px;
  background: #fbfcfb;
  box-shadow: 0 18px 42px -12px rgba(0, 0, 0, 0.55);
  display: flex;
  align-items: center;
  justify-content: center;
  translate: -50% -50%;
  pointer-events: none;
  will-change: opacity, scale;
  animation: spl-mark 1.4s linear both;
}
@media (max-width: 640px) {
  .spl-logo {
    width: 68px;
    height: 68px;
    padding: 8px;
    border-radius: 17px;
  }
}
.spl-logo svg {
  display: block;
  width: 100%;
  height: 100%;
  transform-origin: 50% 50%;
  will-change: transform;
  animation: spl-tilt 1.4s linear both;
}
@keyframes spl-mark {
  0% {
    opacity: 0;
    scale: 0.9;
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }
  22% {
    opacity: 1;
    scale: 1;
    animation-timing-function: linear;
  }
  78% {
    opacity: 1;
    scale: 1;
    animation-timing-function: ease-in-out;
  }
  100% {
    opacity: 0;
    scale: 0.96;
  }
}
@keyframes spl-tilt {
  0%,
  22% {
    transform: rotate(0deg) scale(1);
    animation-timing-function: cubic-bezier(0.34, 1.42, 0.64, 1);
  }
  44% {
    transform: rotate(18deg) scale(1.06);
    animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }
  58%,
  100% {
    transform: rotate(15deg) scale(1);
  }
}
html.splash-skip .splash-root {
  --spl-at: 0s;
  --spl-col: 0.36s;
  --spl-stag: 36ms;
  cursor: default;
  pointer-events: none;
}
@media (max-width: 640px) {
  html.splash-skip .splash-root {
    --spl-col: 0.32s;
    --spl-stag: 30ms;
  }
}
html.splash-skip .spl-logo {
  animation: spl-out-skip 0.12s ease-out forwards;
}
@keyframes spl-out-skip {
  to {
    opacity: 0;
    scale: 0.97;
  }
}
html.splash-skip .spl-col {
  animation-name: spl-up-skip;
}
@keyframes spl-up-skip {
  from {
    transform: translate3d(0, 0, 0);
  }
  to {
    transform: translate3d(0, -101%, 0);
  }
}
html.splash-rm .spl-col,
html.splash-rm .spl-logo {
  animation: none !important;
}
html.splash-rm .spl-logo svg {
  animation: none !important;
  transform: rotate(15deg);
}
html.splash-rm .splash-root {
  animation: spl-fade 0.3s 0.45s both !important;
  pointer-events: none;
}
@keyframes spl-fade {
  to {
    opacity: 0;
  }
}
`.trim();

export const SPLASH_BOOTSTRAP_SCRIPT = `(function(){
  try {
    var path = window.location.pathname || "/";
    if (path !== "/" && path !== "/index.html") return;
    var doc = document.documentElement;
    var key = "scorpio_splash_seen";
    var seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch (e) {}
    if (seen) return;
    try { sessionStorage.setItem(key, "1"); } catch (e) {}

    var reduced = false;
    try { reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}

    doc.classList.add("splash-active");
    if (reduced) doc.classList.add("splash-rm");

    var root = document.createElement("div");
    root.className = "splash-root";
    root.setAttribute("aria-hidden", "true");

    var cols = document.createElement("div");
    cols.className = "spl-cols";
    var colEls = [];
    for (var i = 0; i < 6; i++) {
      var col = document.createElement("span");
      col.className = "spl-col";
      col.style.setProperty("--i", String(i));
      cols.appendChild(col);
      colEls.push(col);
    }

    var svgNS = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("width", "68");
    svg.setAttribute("height", "68");
    svg.setAttribute("fill", "none");
    svg.setAttribute("aria-hidden", "true");
    var grp = document.createElementNS(svgNS, "g");
    grp.setAttribute("transform", "translate(50 50) scale(1.06) translate(-50 -50)");
    var topArrow = document.createElementNS(svgNS, "path");
    topArrow.setAttribute("fill", "#6d1218");
    topArrow.setAttribute("d", "M64.1 6.0L63.7 6.0L37.3 33.9C37.3 33.9 34.9 36.5 34.5 37.3C34.2 37.8 34.3 38.5 34.5 38.9C34.6 39.3 35.0 39.6 35.4 39.7C35.7 39.9 36.0 40.0 36.4 40.0C37.3 40.0 39.1 39.9 40.7 39.6C43.0 39.1 47.6 37.7 49.8 37.3C51.3 37.0 53.1 37.0 53.9 37.0C54.1 37.0 54.3 37.1 54.4 37.3C54.7 37.6 55.3 38.2 55.4 38.8C55.6 39.5 55.7 40.4 55.4 41.3C55.0 42.9 53.2 46.8 52.6 48.5C52.3 49.7 52.1 50.9 52.0 51.7C51.9 52.4 51.9 53.0 52.0 53.5C52.0 54.1 52.3 54.7 52.5 55.0C52.6 55.3 52.8 55.5 53.1 55.6C53.5 55.9 54.4 56.3 55.1 56.4C55.8 56.5 56.7 56.3 57.3 56.2C57.9 56.0 58.3 55.8 58.8 55.4C59.4 55.0 60.0 54.4 60.6 53.6C61.2 52.7 62.2 51.2 62.7 49.8C63.3 48.5 63.6 47.1 63.9 45.5C64.1 43.8 64.3 39.7 64.3 39.7L64.3 23.9L64.6 23.6L64.6 8.6C64.6 8.6 64.8 8.5 64.8 8.4C64.8 8.1 64.9 7.2 64.8 6.8C64.7 6.4 64.1 6.0 64.1 6.0Z");
    var bottomArrow = document.createElementNS(svgNS, "path");
    bottomArrow.setAttribute("fill", "#f59e2d");
    bottomArrow.setAttribute("d", "M45.1 43.8C44.3 43.6 43.5 43.8 42.9 44.0C42.2 44.2 41.9 44.4 41.4 44.8C40.8 45.2 40.0 45.9 39.3 46.8C38.7 47.7 37.7 49.4 37.2 50.6C36.7 51.8 36.5 53.0 36.3 54.0C36.1 55.1 35.8 57.0 35.8 57.0L35.6 72.2C35.6 72.2 35.4 72.3 35.4 72.5C35.3 74.0 35.4 81.6 35.4 81.6L34.9 93.4L35.3 93.9L36.0 93.9L65.2 63.8C65.2 63.8 65.5 63.3 65.5 63.0C65.5 62.6 65.5 61.4 65.5 61.4C65.5 61.4 64.8 60.5 64.2 60.4C63.4 60.2 62.1 60.1 60.8 60.4C59.1 60.7 55.9 61.7 53.9 62.2C52.0 62.6 50.0 63.0 48.8 63.1C47.9 63.2 46.9 63.2 46.3 63.1C45.9 63.1 45.6 62.9 45.3 62.6C45.0 62.3 44.7 61.7 44.5 61.1C44.4 60.6 44.4 60.0 44.5 59.3C44.7 58.5 45.0 57.3 45.5 56.1C45.9 54.8 47.1 52.9 47.5 51.4C48.0 49.9 48.2 48.2 48.2 47.1C48.2 46.2 48.0 45.5 47.5 44.9C46.9 44.4 45.9 43.9 45.1 43.8Z");
    grp.appendChild(topArrow);
    grp.appendChild(bottomArrow);
    svg.appendChild(grp);

    var logo = document.createElement("div");
    logo.className = "spl-logo";
    logo.appendChild(svg);

    root.appendChild(cols);
    root.appendChild(logo);
    doc.appendChild(root);

    var done = false;
    var skipping = false;
    var fallbackTimer = 0;
    var releaseTimer = 0;
    var lastCol = colEls[colEls.length - 1];

    function blockScroll(e) {
      if (!done && !skipping && e.cancelable) e.preventDefault();
    }

    function onPointerMove(e) {
      if (done || skipping || reduced) return;
      var nx = (e.clientX / (window.innerWidth || 1)) - 0.5;
      var ny = (e.clientY / (window.innerHeight || 1)) - 0.5;
      logo.style.transform =
        "translate3d(" + (nx * 14).toFixed(1) + "px," + (ny * 10).toFixed(1) + "px,0) rotate(" + (nx * 10).toFixed(1) + "deg)";
    }

    function finish() {
      if (done) return;
      done = true;
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(releaseTimer);
      root.removeEventListener("click", skip);
      root.removeEventListener("wheel", blockScroll);
      root.removeEventListener("touchmove", blockScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("keydown", onKey);
      root.removeEventListener("animationend", onAnimEnd);
      lastCol.removeEventListener("animationend", onAnimEnd);
      if (root.parentNode) root.parentNode.removeChild(root);
      doc.classList.remove("splash-active", "splash-skip", "splash-rm");
      try { window.dispatchEvent(new Event("scorpio:splash-end")); } catch (e) {}
    }

    function onAnimEnd(e) {
      if (reduced && e.target === root && e.animationName === "spl-fade") {
        finish();
      } else if (e.target === lastCol && (e.animationName === "spl-up" || e.animationName === "spl-up-skip")) {
        finish();
      }
    }

    function skip() {
      if (done || skipping || reduced) return;
      skipping = true;
      root.style.pointerEvents = "none";
      window.clearTimeout(fallbackTimer);
      window.clearTimeout(releaseTimer);

      // Avoid snapping columns back down if they have already started rising
      var anyMoved = false;
      for (var k = 0; k < colEls.length; k++) {
        var ty = 0;
        try {
          var tf = window.getComputedStyle(colEls[k]).transform;
          if (tf && tf !== "none") {
            var mat = new DOMMatrixReadOnly(tf);
            ty = mat.m42;
          }
        } catch (e) {}
        if (ty < -1) {
          anyMoved = true;
          break;
        }
      }

      if (anyMoved && typeof colEls[0].animate === "function") {
        logo.style.animation = "none";
        logo.style.opacity = "0";
        var remaining = colEls.length;
        var finishOne = function () {
          remaining -= 1;
          if (remaining <= 0) finish();
        };
        for (var j = 0; j < colEls.length; j++) {
          var currentTf = window.getComputedStyle(colEls[j]).transform;
          if (!currentTf || currentTf === "none") currentTf = "translate3d(0, 0, 0)";
          colEls[j].style.animation = "none";
          var anim = colEls[j].animate(
            [
              { transform: currentTf },
              { transform: "translate3d(0, -101%, 0)" }
            ],
            {
              duration: 240,
              delay: j * 20,
              easing: "cubic-bezier(0.4, 0, 0.2, 1)",
              fill: "forwards"
            }
          );
          anim.onfinish = finishOne;
          anim.oncancel = finishOne;
        }
        fallbackTimer = window.setTimeout(finish, 460);
      } else {
        doc.classList.add("splash-skip");
        fallbackTimer = window.setTimeout(finish, 720);
      }
    }

    function onKey(e) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        skip();
      }
    }

    root.addEventListener("click", skip);
    root.addEventListener("wheel", blockScroll, { passive: false });
    root.addEventListener("touchmove", blockScroll, { passive: false });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("keydown", onKey);
    if (reduced) {
      root.addEventListener("animationend", onAnimEnd);
      fallbackTimer = window.setTimeout(finish, 1100);
    } else {
      lastCol.addEventListener("animationend", onAnimEnd);
      // Let page clicks/taps pass through as soon as columns start lifting
      releaseTimer = window.setTimeout(function () {
        if (!done) root.style.pointerEvents = "none";
      }, 1500);
      fallbackTimer = window.setTimeout(finish, 3200);
    }
  } catch (e) {
    document.documentElement.classList.remove("splash-active", "splash-skip", "splash-rm");
  }
})();`;
