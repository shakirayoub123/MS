import { useEffect, useState, type RefObject } from "react";

const TOP_ZONE = 80; // always visible this close to the top (px)
const HIDE_AFTER = 24; // scroll down this far in one direction before hiding
const SHOW_AFTER = 10; // scroll up this far before showing

/**
 * True while the header should be out of view: scrolling down hides it, scrolling up shows it.
 * Small back-and-forth movements are ignored so it never flickers, and it stays put
 * while one of its menus is open or a keyboard user is inside it.
 */
export function useAutoHide(ref: RefObject<HTMLElement | null>) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Clamped, so the iOS rubber-band bounce at either end doesn't count as scrolling.
    const position = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return Math.min(Math.max(window.scrollY, 0), Math.max(max, 0));
    };

    let last = position();
    let turn = last; // where the current scroll direction started
    let down = false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = position();
      if (y === last) return;
      const goingDown = y > last;
      if (goingDown !== down) {
        down = goingDown;
        turn = last;
      }
      last = y;

      if (y <= TOP_ZONE) return setHidden(false);
      if (!down) {
        if (turn - y >= SHOW_AFTER) setHidden(false);
        return;
      }
      if (y - turn < HIDE_AFTER) return;
      const inUse = el.querySelector('[aria-expanded="true"], :focus-visible');
      if (!inUse) setHidden(true);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onFocus = () => setHidden(false); // tabbing into the header brings it back

    window.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("focusin", onFocus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      el.removeEventListener("focusin", onFocus);
    };
  }, [ref]);

  return hidden;
}
