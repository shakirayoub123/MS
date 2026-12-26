import type { CSSProperties } from "react";
import s from "./WrittenReviews.module.css";

type Review = { name: string; role: string; avatar: string; text: string; tag: string };

// Dummy reviews — replace with real client reviews before launch.
const reviews: Review[] = [
  { name: "Aisha Rahman", role: "Owner, Bloom Bakery", avatar: "/images/reels/emily.jpg", tag: "Website Design", text: "Our new site went live in under five weeks and online orders doubled in the first month. The team explained every step and never made us feel lost." },
  { name: "Daniel Brooks", role: "Founder, Trailhead Gear", avatar: "/images/reels/ryan.jpg", tag: "SEO", text: "We were stuck on page three for years. Six months in, we rank top three for our main keywords and organic traffic is up 180%." },
  { name: "Sofia Martins", role: "Marketing Lead, Lumen Clinic", avatar: "/images/reels/ava.jpg", tag: "Social Media", text: "They took our Instagram from random posts to a real content system. Engagement is up 4x and we finally get DMs from people ready to book." },
  { name: "Omar Siddiqui", role: "CEO, Fleetwise", avatar: "/images/reels/ethan.jpg", tag: "App Development", text: "Clear scope, weekly demos, and an app our drivers actually enjoy using. Shipped on time, which honestly never happens." },
  { name: "Hannah Lee", role: "Co-founder, Petal & Co", avatar: "/images/reels/claire.jpg", tag: "Website Design", text: "Beautiful design, but what impressed me most was how easy it is to edit pages ourselves. No more waiting on a developer for small changes." },
  { name: "Marcus Webb", role: "Director, Webb Legal", avatar: "/images/team/avatar-4.jpg", tag: "Google Ads", text: "Cost per lead dropped by almost half within two months. Reporting is simple and they always explain what they’re testing next." },
  { name: "Zara Qureshi", role: "Founder, Kashmir Crafts", avatar: "/images/team/avatar-1.jpg", tag: "Website Design", text: "They understood our story and turned it into a store that feels like us. International orders started coming in the week we launched." },
  { name: "Leo Fischer", role: "Head of Growth, Stackr", avatar: "/images/team/avatar-2.jpg", tag: "LinkedIn Leads", text: "Our founder’s LinkedIn now books 8–10 qualified calls a month. The outreach feels personal, not spammy, which mattered a lot to us." },
  { name: "Priya Kapoor", role: "Owner, Studio Kapoor", avatar: "/images/team/avatar-3.jpg", tag: "SEO", text: "Honest, fast, and genuinely invested in our results. Best agency experience we’ve had, and we’ve tried a few." },
];

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#f5a524]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, i) => (
        <svg key={i} viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden>
          <path d="m12 2.8 2.8 5.9 6.4.8-4.7 4.4 1.2 6.4L12 17.2l-5.7 3.1 1.2-6.4L2.8 9.5l6.4-.8z" />
        </svg>
      ))}
    </span>
  );
}

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="rounded-2xl border border-border bg-card p-6 shadow-[0_10px_30px_-24px_rgba(1,0,70,0.35)]">
      <div className="flex items-center justify-between">
        <Stars />
        <span className="rounded-full border border-border px-2 py-0.5 text-[12px] text-muted">{r.tag}</span>
      </div>
      <blockquote className="mt-4 text-[16px] leading-[1.55] tracking-[-0.01em] text-foreground/85">“{r.text}”</blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={r.avatar} alt="" className="size-10 rounded-full object-cover" />
        <div className="leading-tight">
          <p className="text-[15px] font-medium text-foreground">{r.name}</p>
          <p className="text-[13px] text-muted">{r.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

const columns = [
  { items: [reviews[0], reviews[3], reviews[6]], duration: "38s", direction: "normal" },
  { items: [reviews[1], reviews[4], reviews[7]], duration: "46s", direction: "reverse" },
  { items: [reviews[2], reviews[5], reviews[8]], duration: "42s", direction: "normal" },
];

export default function WrittenReviews() {
  return (
    <section id="reviews" aria-label="Written reviews" className="px-4 py-24">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="inline-flex rounded-md border border-border bg-card px-2.5 py-[5px] text-[14px] leading-[16.8px] text-foreground">
              Reviews
            </span>
            <h2 className="mt-5 text-[36px] font-medium leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[50px] sm:leading-[60px]">
              What our clients say
            </h2>
            <p className="mt-2.5 max-w-[600px] text-[18px] leading-[27px] tracking-[-0.02em] text-foreground/80">
              Honest words from businesses we’ve helped launch, rank, and grow.
            </p>
          </div>
          {/* rating summary (placeholder numbers) */}
          <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4">
            <span className="text-[36px] font-medium leading-none tracking-[-0.03em] text-foreground">4.9</span>
            <div>
              <Stars />
              <p className="mt-1 text-[13px] text-muted">from 120+ client reviews</p>
            </div>
          </div>
        </div>

        <div className={`mt-[60px] grid gap-4 md:grid-cols-2 lg:grid-cols-3 ${s.wall}`}>
          {columns.map((col, i) => (
            <div
              key={i}
              className={`${s.column} ${i === 2 ? "hidden lg:flex" : i === 1 ? "hidden md:flex" : ""}`}
              style={{ "--duration": col.duration, "--direction": col.direction } as CSSProperties}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className={s.set} aria-hidden={copy > 0}>
                  {col.items.map((r) => (
                    <ReviewCard key={r.name} r={r} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
