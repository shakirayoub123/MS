"use client";

import { Moon, Sun } from "@/components/icons";

export default function ThemeToggle({ className = "" }: { className?: string }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className={`grid size-[39px] place-items-center rounded-[10px] border border-border bg-card text-foreground transition-colors hover:bg-background ${className}`}
    >
      {/* Icon swaps via CSS so the server render never mismatches */}
      <Moon className="dark:hidden" />
      <Sun className="hidden dark:block" />
    </button>
  );
}
