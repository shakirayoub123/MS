import Link from "next/link";
import type { ReactNode } from "react";
import Logo from "./Logo";
import NewsletterForm from "./NewsletterForm";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";

const studio = [
  { label: "Work", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Pricing", href: "/#pricing" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const ic = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);
const socials = [
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: ic(<><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6S16 11.4 16 13v3" /></>) },
  { label: "Instagram", href: siteConfig.socials.instagram, icon: ic(<><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r=".6" fill="currentColor" /></>) },
  { label: "Facebook", href: siteConfig.socials.facebook, icon: ic(<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z" />) },
];

// Static on purpose: Cache Components disallows `new Date()` during prerender.
const COPYRIGHT_YEAR = 2026;

const heading = "text-[15px] font-medium leading-[20px] tracking-[-0.005em] text-muted";
const link =
  "text-[15px] font-medium leading-[18px] tracking-[-0.005em] text-foreground underline decoration-transparent decoration-1 underline-offset-[5px] transition-[text-decoration-color] duration-200 hover:decoration-current";

export default function Footer() {
  return (
    <footer className="mt-10 border-t border-foreground/15 px-4 pb-10 sm:px-[70px]">
      <div className="mx-auto max-w-[1300px]">
        <div className="mt-12 grid gap-12 md:grid-cols-2 lg:mt-14 lg:grid-cols-[minmax(0,480fr)_minmax(0,284fr)_minmax(0,284fr)_252fr] lg:gap-0">
          {/* brand + newsletter */}
          <div className="lg:pr-10 xl:pr-[80px]">
            <Logo />
            <p className="mt-5 max-w-[340px] text-[16px] leading-[25.92px] tracking-[-0.004em] text-muted">
              A small team in Kashmir that designs and builds fast websites, apps and marketing for growing businesses.
            </p>
            <p className="mt-5 text-[15px] font-medium leading-[20px] text-foreground">Website tips, once a month</p>
            <NewsletterForm />
          </div>

          {/* services */}
          <nav aria-label="Services">
            <p className={heading}>Services</p>
            <ul className="mt-2.5 flex flex-col gap-[18px] leading-[18px]">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={link}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* studio */}
          <nav aria-label="Studio">
            <p className={heading}>Studio</p>
            <ul className="mt-2.5 flex flex-col gap-[18px] leading-[18px]">
              {studio.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* contact */}
          <div>
            <p className={heading}>Contact</p>
            <ul className="mt-2.5 flex flex-col gap-[18px] leading-[18px]">
              <li>
                <a href={`mailto:${siteConfig.email}`} className={link}>
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className={link}>
                  {siteConfig.phone}
                </a>
              </li>
              <li className="-mt-2 max-w-[220px] text-[15px] leading-[22.5px] text-muted">{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-[60px] flex flex-col gap-6 border-t border-foreground/15 pt-[22px] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[15px] leading-[21px] text-muted">
            © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className={link}>
              Privacy
            </Link>
            <Link href="/terms" className={link}>
              Terms
            </Link>
            <div className="ml-1 flex gap-2.5">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-[38px] place-items-center rounded-[10px] border border-border bg-card text-foreground transition-colors hover:border-foreground/40"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
