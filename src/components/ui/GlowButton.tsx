import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./GlowButton.module.css";

type Size = "sm" | "md" | "lg";

type Common = {
  children: ReactNode;
  size?: Size;
  /** "glow" (navy, default) or "outline" (light partner button). */
  variant?: "glow" | "outline";
  className?: string;
};

type AsButton = Common & Omit<ComponentPropsWithoutRef<"button">, keyof Common> & { href?: undefined };
type AsLink = Common & Omit<ComponentPropsWithoutRef<"a">, keyof Common> & { href: string };

export type GlowButtonProps = AsButton | AsLink;

/**
 * Black pill button with a blue glow, dot texture and lit rim.
 * - `href` starting with "/" or "#" → Next.js <Link>
 * - any other `href` → <a target="_blank">
 * - no `href` → <button>
 */
export default function GlowButton({
  children,
  size = "md",
  variant = "glow",
  className,
  ...rest
}: GlowButtonProps) {
  const cls = cn(styles.btn, styles[size], variant === "outline" && styles.outline, className);
  const inner = (
    <>
      <span aria-hidden className={styles.glow} />
      <span aria-hidden className={styles.glowHover} />
      <span aria-hidden className={styles.dots} />
      <span aria-hidden className={styles.flare} />
      <span className={styles.label}>{children}</span>
    </>
  );

  if (rest.href !== undefined) {
    const { href, ...a } = rest as AsLink;
    const internal = href.startsWith("/") || href.startsWith("#");
    return internal ? (
      <Link href={href} className={cls} {...a}>
        {inner}
      </Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...a}>
        {inner}
      </a>
    );
  }

  const { type = "button", ...b } = rest as AsButton;
  return (
    <button type={type} className={cls} {...b}>
      {inner}
    </button>
  );
}
