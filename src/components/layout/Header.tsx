"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import Dropdown from "./Dropdown";
import NavLink from "./NavLink";
import { ChevronDown, Globe, Check, Menu, Close } from "@/components/icons";
import { mainNav, pagesMenu } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import GlowButton from "@/components/ui/GlowButton";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-[15px]">
      <nav className="mx-auto max-w-[1180px] rounded-2xl border border-border bg-card shadow-[0_10px_30px_-14px_rgba(0,0,0,0.14)]">
        <div className="flex h-[60px] items-center pl-5 pr-[7px]">
          <Logo />

          {/* Center links */}
          <ul className="ml-auto hidden items-center gap-7 lg:flex">
            {mainNav.map((item) => (
              <li key={item.label}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
            <li>
              <Dropdown label="Pages" underline trigger={<>Pages <ChevronDown /></>}>
                <div className="grid w-[420px] grid-cols-2 gap-1">
                  {pagesMenu.map((col) => (
                    <div key={col.title} className="p-2">
                      <p className="px-2 pb-2 text-xs font-medium uppercase tracking-wider text-muted">
                        {col.title}
                      </p>
                      {col.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          className="block rounded-lg px-2 py-2 text-[15px] font-medium transition-colors hover:bg-background"
                        >
                          {l.label}
                        </Link>
                      ))}
                    </div>
                  ))}
                </div>
              </Dropdown>
            </li>
          </ul>

          {/* Right actions */}
          <div className="ml-auto flex items-center lg:ml-10 xl:ml-[124px]">
            <div className="mr-3 hidden lg:block">
              <Dropdown label="Language" align="right" trigger={<><Globe /> English <ChevronDown /></>}>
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
              <GlowButton href={siteConfig.bookingUrl} size="sm">
                Book a free call
              </GlowButton>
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
            <div className="mt-3 sm:hidden">
              <GlowButton href={siteConfig.bookingUrl} className="w-full">
                Book a free call
              </GlowButton>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
