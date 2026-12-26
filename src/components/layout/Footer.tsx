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
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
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

const heading = "text-[17px] text-muted";
const link = "text-[17px] text-foreground transition-opacity hover:opacity-60";

export default function Footer() {
  return (
    <footer className="px-4 pb-10 pt-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:gap-10">
          {/* brand + newsletter */}
          <div>
            <Logo />
            <p className="mt-6 max-w-[420px] text-[18px] leading-[1.6] text-muted">
              A small team in Kashmir that designs and builds fast websites, apps, and marketing for growing
              businesses.
            </p>
            <p className="mt-8 text-[17px] font-medium text-foreground">Website tips, once a month</p>
            <NewsletterForm />
          </div>

          {/* services */}
          <nav aria-label="Services">
            <p className={heading}>Services</p>
            <ul className="mt-5 flex flex-col gap-[18px]">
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
            <ul className="mt-5 flex flex-col gap-[18px]">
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
            <ul className="mt-5 flex flex-col gap-[18px]">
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
              <li className="text-[17px] leading-[1.6] text-muted">{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-20 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[17px] text-muted">© {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <Link href="/privacy-policy" className={link}>
              Privacy
            </Link>
            <Link href="/terms" className={link}>
              Terms
            </Link>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-[46px] place-items-center rounded-[10px] border border-border bg-card text-foreground transition-colors hover:border-[#4f46e5]"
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
