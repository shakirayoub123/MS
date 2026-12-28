"use client";

import InView from "@/components/ui/InView";
import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";
import s from "./FAQ.module.css";
import SectionHeader from "@/components/ui/SectionHeader";

const faqs = [
  { q: "How much will my project cost?", a: "It depends on what you need. After a free call, you get a written quote with the scope and price, so you know the cost before any work starts." },
  { q: "How long will it take?", a: "It depends on the size of the project. You get a timeline with clear milestones before we begin." },
  { q: "I’m not sure what I need. Can you help?", a: "Yes. Tell us the problem, such as too few enquiries or too much manual work, and we’ll suggest where to start." },
  { q: "Will I own my website or software?", a: "Yes. Once the project is paid for, what we build for you is yours." },
  { q: "What happens after launch?", a: "We offer maintenance and support to fix problems, make updates and keep improving." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-label="Frequently asked questions" className={`site-section ${s.section}`}>
      <div className="site-container grid gap-12 lg:grid-cols-[400px_1fr] lg:gap-16">
        {/* left — stays in view while the questions scroll (like the reference) */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeader
            eyebrow={
            <svg viewBox="0 0 24 24" width={22} height={22} className="text-[#139ce7]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M12 3v6M5 7l4 4M3 14h5" />
            </svg>
            }
            title={
              <>
                Questions, <span className="font-serif font-normal italic tracking-[-0.02em] text-[1.08em]">answered</span>
              </>
            }
            description="Everything businesses ask before starting a project. Still curious? Ask a strategist, not a sales rep."
          />

          <InView className={`reveal mt-6 rounded-3xl p-[26px] ${s.card}`}>
            <div className="flex items-start justify-between gap-3">
              <Image
                src="/images/team/founder.jpg"
                alt="Aaqib"
                width={112}
                height={112}
                className="size-14 rounded-full object-cover ring-2 ring-white dark:ring-white/15"
              />
              <span className="inline-flex items-center gap-2 rounded-full bg-white/80 py-1.5 pl-1.5 pr-3 text-[13px] font-medium text-[#111] shadow-[0_0_0_1px_rgba(17,17,17,0.04),0_10px_24px_-10px_rgba(17,17,17,0.28)]">
                <span className="grid size-7 place-items-center rounded-full bg-[#fde7ea] text-[12px]" aria-hidden>💬</span>
                Ask anything
              </span>
            </div>
            <p className="heading-card mt-5 !text-[18px] !leading-[23.4px]">Talk to Aaqib, our lead strategist</p>
            <p className={`mt-1.5 flex items-center gap-2 text-[15px] ${s.dim}`}>
              <span className="size-1.5 rounded-full bg-[#3ea65a]" />
              Usually replies within an hour
            </p>
            <Button href={siteConfig.bookingUrl} className="mt-5">
              Book a free strategy call
            </Button>
          </InView>
        </div>

        {/* right: accordion */}
        <InView className="reveal">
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
        </InView>
      </div>
    </section>
  );
}
