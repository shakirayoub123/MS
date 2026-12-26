"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, type ReactNode } from "react";

/** 1px underline that slides in from the left on hover; stays visible when `active`. */
export function Underline({ active = false }: { active?: boolean }) {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 top-[29px] h-px overflow-hidden">
      <span
        className={`block h-full w-full bg-foreground transition-transform duration-[450ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0 group-focus-visible:translate-x-0 ${
          active ? "translate-x-0" : "-translate-x-[105%]"
        }`}
      />
    </span>
  );
}

const isActive = (href: string, pathname: string) =>
  !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));

/** Reads the URL, so it must sit inside <Suspense> (Cache Components). */
function RouteUnderline({ href }: { href: string }) {
  const pathname = usePathname();
  return <Underline active={isActive(href, pathname)} />;
}

export default function NavLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group relative block py-2 text-[15px] font-medium leading-[18px] tracking-[-0.005em] text-foreground outline-none"
    >
      {children}
      <Suspense fallback={<Underline />}>
        <RouteUnderline href={href} />
      </Suspense>
    </Link>
  );
}
