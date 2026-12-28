"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Services row on desktop:
 *  1. arrive at the section → it settles in place showing cards 1–3
 *  2. scroll once → the row glides over to show the 4th card (cards 2–4)
 *  3. keep scrolling → the page carries on to the next section as normal
 * Scrolling back up mirrors it: cards 2–4 → glide back to 1–3 → section above.
 * Small screens / short viewports / reduced motion: a normal swipeable row.
 */
const PIN = 450; // px of scroll the section stays in place (one scroll to slide + a short pause)
const TRIGGER = 60; // px into the pin before the row slides to the 4th card
const DURATION = 600; // ms for the glide
const EASING = "cubic-bezier(0.65, 0, 0.35, 1)";

export default function HorizontalPin({ header, children }: { header: ReactNode; children: ReactNode }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);
  const [stickyH, setStickyH] = useState(0);

  // measure the pinned block so the pin works at any window height / zoom level
  useEffect(() => {
    const el = stickyRef.current;
    if (!el || !pinned) return;
    const ro = new ResizeObserver(() => setStickyH(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [pinned]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPinned(mq.matches && !rm.matches);
    sync();
    mq.addEventListener("change", sync);
    rm.addEventListener("change", sync);
    return () => {
      mq.removeEventListener("change", sync);
      rm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const row = rowRef.current;
    const vp = viewportRef.current;
    const outer = outerRef.current;
    if (!row || !vp || !outer) return;
    if (!pinned) {
      row.style.transform = "";
      row.style.transition = "";
      return;
    }
    let overflow = Math.max(0, row.scrollWidth - vp.clientWidth);
    let shown = -1;
    let raf = 0;

    const apply = (animate: boolean) => {
      raf = 0;
      // where the block starts sticking (0, or higher up when it's taller than the window)
      const h = stickyRef.current?.offsetHeight ?? 0;
      const pinStart = Math.min(0, window.innerHeight - h);
      const goal = pinStart - outer.getBoundingClientRect().top > TRIGGER ? 1 : 0;
      if (goal === shown) return;
      shown = goal;
      row.style.transition = animate ? `transform ${DURATION}ms ${EASING}` : "none";
      row.style.transform = `translate3d(${-goal * overflow}px,0,0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(() => apply(true));
    };
    const onResize = () => {
      overflow = Math.max(0, row.scrollWidth - vp.clientWidth);
      shown = -1;
      apply(false);
    };
    apply(false);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [pinned]);

  return (
    <div ref={outerRef} style={pinned ? { height: stickyH + PIN } : undefined}>
      <div
        ref={stickyRef}
        className={pinned ? "site-section sticky" : "site-section"}
        // stick at the top; if the block is taller than the window, stick once its bottom is in view
        style={pinned ? { top: `min(0px, calc(100vh - ${stickyH}px))` } : undefined}
      >
        <div className="site-container">
          {header}
          <div
            ref={viewportRef}
            className={
              pinned
                ? "section-content [clip-path:inset(-60px_0)]"
                : "section-content -mx-4 snap-x snap-mandatory overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            }
          >
            <div ref={rowRef} className="flex w-max gap-[30px] will-change-transform">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
