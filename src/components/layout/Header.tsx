"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Dropdown from "./Dropdown";
import NavLink, { Underline } from "./NavLink";
import MegaMenu from "./MegaMenu";
import { useAutoHide } from "./useAutoHide";
import { ChevronDown, Globe, Check, Menu, Close } from "@/components/icons";
import { mainNav, pagesMenu } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";
import { industries } from "@/data/industries";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const hidden = useAutoHide(headerRef);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // hover intent: open immediately, close after a short delay
  const openMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setMegaOpen(true);
  };
  const closeMega = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setMegaOpen(false), 150);
  };

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  return (
    // Moves with `transform` only, so hiding it never shifts the page. -150% also clears the shadow.
    <header
      ref={headerRef}
      data-hidden={hidden}
      style={{ viewTransitionName: "site-header" }} // held still during page transitions (motion.css)
      className={`sticky top-0 z-50 px-4 pt-[15px] transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
        hidden ? "pointer-events-none -translate-y-[150%]" : "translate-y-0"
      }`}
    >
      <nav className="site-container relative rounded-2xl border border-border bg-card shadow-[0_10px_30px_-14px_rgba(0,0,0,0.14)]">
        <div className="flex h-[60px] items-center pl-5 pr-[7px]">
          <Logo />

          {/* Center links */}
          <ul className="ml-auto hidden items-center gap-5 lg:flex xl:gap-7">
            {mainNav.map((item) => (
              <li key={item.label}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
            <li onMouseEnter={openMega} onMouseLeave={closeMega}>
              <button
                type="button"
                aria-expanded={megaOpen}
                aria-controls="industries-menu"
                onClick={() => setMegaOpen((o) => !o)}
                className="group relative flex items-center gap-1.5 py-2 text-[15px] font-medium leading-[18px] tracking-[-0.005em] text-foreground outline-none"
              >
                Industries
                <ChevronDown className={`transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`} />
                <Underline active={megaOpen} />
              </button>
            </li>
          </ul>

          {/* Right actions */}
          <div className="ml-auto flex items-center xl:ml-[124px]">
            <div className="mr-3 hidden lg:block">
              <Dropdown label="Language" align="right" trigger={<><Globe /> <span className="hidden xl:inline">English</span> <ChevronDown /></>}>
                <div className="w-40">
                  <button className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-[15px] font-medium hover:bg-background">
                    English <Check className="text-accent" />
                  </button>
                </div>
              </Dropdown>
            </div>

            <ThemeToggle className="mr-1.5" />

            {/* wrapper handles visibility: the button's own CSS sets display */}
            <span className="hidden sm:block">
              <Button href={siteConfig.bookingUrl} size="sm">
                Speak to an expert
              </Button>
            </span>

            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
              className="ml-1.5 grid size-[39px] place-items-center rounded-[10px] text-foreground lg:hidden"
            >
              {mobileOpen ? <Close /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Industries mega menu (desktop) */}
        <div className="hidden lg:block">
          <MegaMenu open={megaOpen} onEnter={openMega} onLeave={closeMega} onNavigate={() => setMegaOpen(false)} />
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="border-t border-border px-5 pb-5 pt-3 lg:hidden">
            <ul className="flex flex-col">
              {[...mainNav, ...pagesMenu[1].links.filter((l) => l.href === "/contact")].map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 text-[17px] font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs font-medium uppercase tracking-wider text-muted">Industries</p>
            <ul className="mt-1 grid grid-cols-2 gap-x-4">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} onClick={() => setMobileOpen(false)} className="block py-2 text-[15px]">
                    {i.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 sm:hidden">
              <Button href={siteConfig.bookingUrl} className="w-full">
                Speak to an expert
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
