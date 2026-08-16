"use client";

import { useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   HeroAmbient — living-photograph overlay
   Pure CSS animations + minimal JS for randomised shooting stars.
   Sits behind the grain overlay (-z-15) so it blends with the
   existing hero without altering layout or stacking.
   ═══════════════════════════════════════════════════════════════ */

/* ── Shooting-star helpers ─────────────────────────────────────── */

interface Star {
  el: HTMLDivElement;
  timeout: ReturnType<typeof setTimeout> | null;
}

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function triggerShootingStar(star: Star) {
  const el = star.el;

  // Random start position in the upper 40% of the container
  const startX = randomBetween(5, 90);
  const startY = randomBetween(2, 35);

  // Travel a short distance (4–12% of viewport)
  const angle = randomBetween(15, 55); // degrees below horizontal
  const dist = randomBetween(4, 10);
  const rad = (angle * Math.PI) / 180;
  const dx = Math.cos(rad) * dist;
  const dy = Math.sin(rad) * dist;

  // Duration 0.6–1.2s
  const dur = randomBetween(0.6, 1.2);

  el.style.setProperty("--ss-x", `${startX}%`);
  el.style.setProperty("--ss-y", `${startY}%`);
  el.style.setProperty("--ss-dx", `${dx}vw`);
  el.style.setProperty("--ss-dy", `${dy}vh`);
  el.style.setProperty("--ss-dur", `${dur}s`);

  // Reset animation
  el.classList.remove("ambient-shooting-active");
  // Force reflow so the animation restarts
  void el.offsetWidth;
  el.classList.add("ambient-shooting-active");

  // Schedule next firing
  const next = randomBetween(4000, 12000);
  star.timeout = setTimeout(() => triggerShootingStar(star), next);
}

/* ── Component ─────────────────────────────────────────────────── */

export default function HeroAmbient() {
  const containerRef = useRef<HTMLDivElement>(null);
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    // Respect prefers-reduced-motion
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const container = containerRef.current;
    if (!container) return;

    // Create 3 shooting-star elements (sparse, never a shower)
    const starEls: Star[] = [];
    for (let i = 0; i < 3; i++) {
      const el = document.createElement("div");
      el.className = "ambient-shooting-star";
      container.appendChild(el);
      const star: Star = { el, timeout: null };
      starEls.push(star);

      // Stagger initial triggers so they don't all fire at once
      const initialDelay = randomBetween(1000, 6000) + i * 3000;
      star.timeout = setTimeout(() => triggerShootingStar(star), initialDelay);
    }
    starsRef.current = starEls;

    // Handle dynamic motion preference changes
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        // User enabled reduce-motion — stop everything
        starEls.forEach((s) => {
          if (s.timeout) clearTimeout(s.timeout);
          s.el.classList.remove("ambient-shooting-active");
        });
      } else {
        // User disabled reduce-motion — restart
        starEls.forEach((s, i) => {
          const delay = randomBetween(1000, 4000) + i * 2000;
          s.timeout = setTimeout(() => triggerShootingStar(s), delay);
        });
      }
    };
    mq.addEventListener("change", onChange);

    return () => {
      mq.removeEventListener("change", onChange);
      starEls.forEach((s) => {
        if (s.timeout) clearTimeout(s.timeout);
        s.el.remove();
      });
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -15 }}
      aria-hidden="true"
    >
      {/* ── 1. Tail-light breathing glow ────────────────────── */}
      <div className="ambient-taillight ambient-taillight-wide" />
      <div className="ambient-taillight ambient-taillight-tall" />

      {/* ── 2. Indicator amber pulse ────────────────────────── */}
      <div className="ambient-indicator ambient-indicator-wide" />
      <div className="ambient-indicator ambient-indicator-tall" />

      {/* ── 3. Interior cabin glow ──────────────────────────── */}
      <div className="ambient-interior ambient-interior-wide" />
      <div className="ambient-interior ambient-interior-tall" />

      {/* ── 4. Shooting stars are appended via JS above ────── */}

      {/* ── 5. Haze / fog drift ─────────────────────────────── */}
      <div className="ambient-haze ambient-haze-1" />
      <div className="ambient-haze ambient-haze-2" />
    </div>
  );
}
