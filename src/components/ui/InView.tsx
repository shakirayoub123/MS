"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marks its wrapper so CSS can play an entrance once it scrolls into view:
 * data-inview="wait" (still below the screen) → data-inview="play".
 * Without JS, or if it's already on screen, content is simply visible.
 */
export default function InView({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.inview = "wait";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.inview = "play";
        io.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.inview;
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
