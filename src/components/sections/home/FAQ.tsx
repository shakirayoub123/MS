"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site";
import GlowButton from "@/components/ui/GlowButton";
import s from "./FAQ.module.css";
import SectionHeader from "@/components/ui/SectionHeader";

const faqs = [
  { q: "How much of my time does this take?", a: "About one hour a week: a 30-minute shoot plan call and quick approvals in a shared board." },
  { q: "Do you film on site or use creators?", a: "Both. Our crew films on site for product and founder content, and we cast vetted creators from our network for UGC-style videos." },
  { q: "Which platforms do you work on?", a: "Instagram, TikTok and YouTube Shorts, plus LinkedIn for B2B brands. Every video is cut natively for each platform, never just resized." },
  { q: "How fast will we see results?", a: "Most clients see their first 100K-view post within 30 days, and steady follower growth from month two as the weekly rhythm compounds." },
  { q: "Can we approve content before it goes live?", a: "Always. Every script and edit lands in your shared board first, and nothing is posted until you approve it." },
  { q: "Do you lock us into a long contract?", a: "No. It’s month to month after the first 90 days, and you can pause or cancel with 30 days’ notice." },
];

const avatars = ["/images/reels/emily.jpg", "/images/reels/ava.jpg", "/images/reels/claire.jpg"];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently asked questions" className={`px-4 py-24 ${s.section}`}>
      <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-[400px_1fr] lg:gap-16">
        {/* left — stays in view while the questions scroll (like the reference) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow={
            <svg viewBox="0 0 24 24" width={22} height={22} className="text-[#f06a2b]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M12 3v6M5 7l4 4M3 14h5" />
            </svg>
            }
            title={
              <>
                Questions, <span className="font-serif font-normal italic tracking-[-0.02em] text-[1.08em]">answered</span>
              </>
            }
            description="Everything brands ask before their first shoot. Still curious? Ask a strategist, not a sales rep."
          />

          <div className={`mt-6 rounded-3xl p-[26px] ${s.card}`}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex -space-x-2.5">
                {avatars.map((src) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={src} src={src} alt="" className="size-10 rounded-full object-cover ring-2 ring-white dark:ring-[#0c0c14]" />
                ))}
              </div>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-1.5 pr-3 text-[13px] font-medium text-[#111] shadow-[0_0_0_1px_rgba(17,17,17,0.04),0_10px_24px_-10px_rgba(17,17,17,0.28)]">
                <span className="grid size-7 place-items-center rounded-full bg-[#fde7ea] text-[12px]" aria-hidden>💬</span>
                Ask anything
              </span>
            </div>
            <p className="heading-card mt-5 !text-[18px] !leading-[23.4px]">Talk to Maya, our lead strategist</p>
            <p className={`mt-1.5 flex items-center gap-2 text-[15px] ${s.dim}`}>
              <span className="size-1.5 rounded-full bg-[#3ea65a]" />
              Usually replies within an hour
            </p>
            <GlowButton href={siteConfig.bookingUrl} size="sm" className="mt-5">
              Book a free strategy call
            </GlowButton>
          </div>
        </div>

        {/* right: accordion */}
        <div>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i + 1}`;
            return (
              <div key={f.q} className={s.item} data-open={isOpen}>
                <button
                  type="button"
                  className={s.trigger}
                  aria-expanded={isOpen}
                  aria-controls={`${id}-panel`}
                  id={`${id}-button`}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <span className={`block ${isOpen ? "pt-[5px]" : ""} text-[18px] font-medium leading-[23.4px] tracking-[-0.01em] text-foreground`}>{f.q}</span>
                    <span className={s.panel} id={`${id}-panel`} role="region" aria-labelledby={`${id}-button`}>
                      <span className={s.panelInner}>
                        <span className="text-body block max-w-[540px] pt-2.5">{f.a}</span>
                      </span>
                    </span>
                  </span>
                  <span className={s.icon} aria-hidden>
                    <svg viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                      <path d="M5 12h14" />
                      {!isOpen && <path d="M12 5v14" />}
                    </svg>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
