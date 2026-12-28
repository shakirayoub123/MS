"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Gentle start and stop, so long jumps down the page don't lurch. */
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

/**
 * Site-wide smooth scrolling. Eases the mouse wheel; touch screens keep their native scrolling.
 * Same-page links (/#faq) glide to their section. With "reduced motion" on, Lenis turns
 * its smoothing off by itself. To keep native scrolling in an element, add data-lenis-prevent.
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.12, // higher = follows the wheel more closely
      stopInertiaOnNavigate: true,
      prevent: (node) => node.tagName === "TEXTAREA",
    });

    // Runs before Next's <Link>, which would jump straight to the section.
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.("a");
      if (!link || link.target === "_blank" || !link.hash) return;
      if (link.origin !== location.origin || link.pathname !== location.pathname) return;
      const section = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!section) return;

      e.preventDefault();
      const { hash } = link;
      const distance = Math.abs(section.getBoundingClientRect().top);
      lenis.scrollTo(section, {
        duration: Math.min(0.7 + distance / 5000, 1.8),
        easing: easeInOut,
        // updated at the end: Next re-renders on a URL change, which could cause a hitch mid-scroll
        onComplete: () => hash !== location.hash && history.pushState(null, "", hash),
      });
      // keyboard and screen reader users continue from the section, not from the link
      section.setAttribute("tabindex", "-1");
      section.focus({ preventScroll: true });
    };
    // Back / forward: let the browser restore the position without leftover motion.
    const onPopState = () => lenis.reset();

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
      lenis.destroy();
    };
  }, []);

  return null;
}
