"use client";

import { useEffect, useState } from "react";
import s from "../ServicesGrid.module.css";

// Each line: [indent, keyword, rest]
const CODE: [number, string, string][] = [
  [0, "export default", " function Home() {"],
  [1, "const", " [leads, setLeads] = useState([]);"],
  [1, "useEffect", "(() => {"],
  [2, "", "fetchLeads().then(setLeads);"],
  [1, "", "}, []);"],
  [1, "return", " <Hero title=\"Grow faster\" />;"],
  [0, "", "}"],
];
const TOTAL = CODE.reduce((n, [, k, r]) => n + k.length + r.length, 0);

/** Types the snippet out character by character, pauses, then starts over. */
export default function CodeTyper() {
  const [n, setN] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // show the whole snippet without animating
      const t = setTimeout(() => setN(TOTAL), 0);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => setN((v) => (v >= TOTAL + 60 ? 0 : v + 1)), 45);
    return () => clearInterval(id);
  }, []);

  // How many characters of each line are visible after `n` keystrokes.
  const lines = CODE.map(([indent, kw, rest], i) => {
    const before = CODE.slice(0, i).reduce((t, [, k, r]) => t + k.length + r.length, 0);
    const shown = Math.min(Math.max(n - before, 0), kw.length + rest.length);
    return { indent, kw: kw.slice(0, shown), rest: rest.slice(0, Math.max(0, shown - kw.length)), shown, len: kw.length + rest.length };
  });
  const active = lines.findIndex((l) => l.shown < l.len);
  const caretLine = active === -1 ? lines.length - 1 : active;

  return (
    <pre className="w-full overflow-hidden p-2 font-mono text-[9px] leading-[15px]">
      {lines.map((l, i) =>
        l.shown === 0 && i !== caretLine ? null : (
          <div key={i} style={{ paddingLeft: l.indent * 12 }}>
            <span style={{ color: "rgb(var(--accent))" }}>{l.kw}</span>
            <span className={s.text}>{l.rest}</span>
            {i === caretLine && <span className={s.caret} />}
          </div>
        ),
      )}
    </pre>
  );
}
