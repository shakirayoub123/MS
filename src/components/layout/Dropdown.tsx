"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Underline } from "./NavLink";

/** Opens on hover (desktop) and on click/tap; closes on outside click or Escape. */
export default function Dropdown({
  trigger,
  children,
  align = "center",
  label,
  underline = false,
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: "center" | "right";
  label: string;
  /** Show the nav-style sliding underline on hover. */
  underline?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={open}
        aria-label={label}
        onClick={() => setOpen((o) => !o)}
        className="group relative flex items-center gap-1.5 py-2 text-[15px] font-medium leading-[18px] tracking-[-0.005em] text-foreground outline-none"
      >
        {trigger}
        {underline && <Underline active={open} />}
      </button>
      <div
        className={`absolute top-full pt-4 transition duration-150 ${
          align === "center" ? "left-1/2 -translate-x-1/2" : "right-0"
        } ${open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"}`}
        onClick={() => setOpen(false)}
      >
        <div className="rounded-2xl border border-border bg-card p-2 shadow-[0_18px_40px_-16px_rgba(0,0,0,0.18)]">
          {children}
        </div>
      </div>
    </div>
  );
}
