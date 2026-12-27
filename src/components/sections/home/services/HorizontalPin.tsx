"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Desktop: pins the section and slides the row sideways while the page scrolls,
 * so cards past the edge (the 4th) glide into view. Small screens / short viewports /
 * reduced motion: a normal swipeable row instead.
 */
const SPEED = 1.8; // px of page scroll per px of sideways travel (higher = calmer)
const HOLD = 0.1; // fraction of the pin spent still at each end
const EASE = 0.12; // smoothing per frame (lower = smoother/slower)

export default function HorizontalPin({ header, children }: { header: ReactNode; children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const [overflow, setOverflow] = useState(0);

  // decide mode + measure how far the row needs to travel
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 760px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const measure = () => {
      const on = mq.matches && !rm.matches;
      setPinned(on);
      const row = rowRef.current;
      const vp = viewportRef.current;
      if (row && vp) setOverflow(Math.max(0, row.scrollWidth - vp.clientWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    rm.addEventListener("change", measure);
    return () => {
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
      rm.removeEventListener("change", measure);
    };
  }, []);

  // re-measure once the layout has switched mode (padding differs between modes)
  useEffect(() => {
    const row = rowRef.current;
    const vp = viewportRef.current;
    if (row && vp) setOverflow(Math.max(0, row.scrollWidth - vp.clientWidth));
  }, [pinned]);

  // scroll → translateX, smoothed: the row eases toward the scroll position every frame
  useEffect(() => {
    const row = rowRef.current;
    const bar = barRef.current;
    if (!row) return;
    if (!pinned || overflow === 0) {
      row.style.transform = "";
      return;
    }
    const distance = overflow * SPEED;
    let current = -1;
    let raf = 0;
    const target = () => {
      const outer = outerRef.current;
      if (!outer) return 0;
      const raw = Math.min(Math.max(-outer.getBoundingClientRect().top / distance, 0), 1);
      // short hold at both ends so the first and last cards settle before/after moving
      return Math.min(Math.max((raw - HOLD) / (1 - 2 * HOLD), 0), 1);
    };
    const tick = () => {
      const goal = target();
      current = current < 0 ? goal : current + (goal - current) * EASE;
      if (Math.abs(goal - current) < 0.0005) current = goal;
      row.style.transform = `translate3d(${(-current * overflow).toFixed(2)}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${0.25 + current * 0.75})`;
      raf = current === goal ? 0 : requestAnimationFrame(tick);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pinned, overflow]);

  return (
    <div ref={outerRef} style={pinned ? { height: `calc(100vh + ${Math.round(overflow * SPEED)}px)` } : undefined}>
      <div className={pinned ? "sticky top-0 h-screen overflow-hidden px-4 pt-24" : "px-4 py-24"}>
        <div className="mx-auto w-full max-w-[1200px]">
          {header}
          <div
            ref={viewportRef}
            className={pinned ? "mt-10 [clip-path:inset(-60px_0)]" : "-mx-4 mt-10 snap-x snap-mandatory overflow-x-auto px-4 pb-4 [scrollbar-width:none]"}
          >
            <div ref={rowRef} className="flex w-max gap-[30px] will-change-transform">
              {children}
            </div>
          </div>
          {pinned && overflow > 0 && (
            <div aria-hidden className="mt-8 h-[3px] w-[160px] overflow-hidden rounded-full bg-foreground/10">
              <div ref={barRef} className="h-full w-full origin-left rounded-full bg-[#0e7fc6]" style={{ transform: "scaleX(0.25)" }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
