"use client";

import { useEffect, useRef, type ReactNode } from "react";

const MAX_BOOST = 5; // fastest a row gets while scrolling (× normal speed)

/**
 * Wraps the moving tool rows and adds:
 *  - a light that follows the cursor (via --mx / --my, drawn in CSS)
 *  - rows that speed up with the page scroll, then ease back
 *  - a hovered row that glides to a stop instead of freezing
 * Without JS (or with reduced motion) the plain CSS version still works.
 */
export default function ToolsStage({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stage = ref.current;
    if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rows = Array.from(stage.querySelectorAll<HTMLElement>("[data-row]"));
    const rates = rows.map(() => 1);
    let hovered = -1;
    let boost = 0;
    let visible = false;
    let frame = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();

    const tick = () => {
      frame = 0;
      boost *= 0.93;
      if (boost < 0.01) boost = 0;
      let settled = boost === 0;

      rows.forEach((row, i) => {
        const target = i === hovered ? 0 : 1 + boost;
        const next = Math.abs(target - rates[i]) < 0.01 ? target : rates[i] + (target - rates[i]) * 0.12;
        if (next !== target) settled = false;
        if (next === rates[i]) return;
        rates[i] = next;
        for (const track of row.children) {
          for (const a of track.getAnimations()) a.playbackRate = next;
        }
      });
      if (!settled) wake();
    };
    const wake = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const now = performance.now();
      const speed = Math.abs(window.scrollY - lastY) / Math.max(now - lastT, 16); // px per ms
      lastY = window.scrollY;
      lastT = now;
      if (!visible) return;
      boost = Math.min(Math.max(boost, speed * 1.6), MAX_BOOST - 1);
      wake();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const box = stage.getBoundingClientRect();
      stage.style.setProperty("--mx", `${e.clientX - box.left}px`);
      stage.style.setProperty("--my", `${e.clientY - box.top}px`);
      stage.dataset.lit = "true";
      const over = rows.findIndex((r) => r.contains(e.target as Node));
      if (over !== hovered) {
        hovered = over;
        wake();
      }
    };
    const onLeave = () => {
      hovered = -1;
      delete stage.dataset.lit;
      wake();
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(stage);
    stage.dataset.live = "true"; // turns off the CSS hover pause
    window.addEventListener("scroll", onScroll, { passive: true });
    stage.addEventListener("pointermove", onMove);
    stage.addEventListener("pointerleave", onLeave);

    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      delete stage.dataset.live;
      window.removeEventListener("scroll", onScroll);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
