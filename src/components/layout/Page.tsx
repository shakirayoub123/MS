import { ViewTransition, type ReactNode } from "react";

/**
 * The <main> of every page. Fades the old page out and the new one in when navigating
 * (styles: "Page transitions" in motion.css). Use it in each page.tsx, not in the layout.
 */
export default function Page({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main className={className}>{children}</main>
    </ViewTransition>
  );
}
