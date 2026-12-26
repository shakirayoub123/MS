import type { CSSProperties, ReactNode } from "react";
import s from "./ClientReels.module.css";

type Reel = {
  user: string;
  caption: string;
  avatar: string;
  video: string;
  counts: [string, string, string, string]; // likes, comments, reposts, shares
};

// Dummy reels — placeholder portraits (pravatar.cc) animated into 2s loops.
// Swap `video`/`avatar` for real client clips before launch (muted, short, looping MP4s work best).
const reels: Reel[] = [
  { user: "emilyonmic", caption: "Your content gets better the more you...", avatar: "/images/reels/emily.jpg", video: "/videos/reel-emily.mp4", counts: ["105K", "12.5K", "5.2K", "24K"] },
  { user: "ryanmercer.studio", caption: "his changed how I show up online.", avatar: "/images/reels/ryan.jpg", video: "/videos/reel-ryan.mp4", counts: ["5,948", "46", "35", "10.6K"] },
  { user: "avacollective", caption: "The consistency cheat code no one tal...", avatar: "/images/reels/ava.jpg", video: "/videos/reel-ava.mp4", counts: ["5,948", "46", "35", "10.6K"] },
  { user: "ethaneditz", caption: "Creators aren’t lucky. They’re trained.", avatar: "/images/reels/ethan.jpg", video: "/videos/reel-ethan.mp4", counts: ["5,242", "102", "350", "10.6K"] },
  { user: "clairecreates", caption: "Freelancers are going crazy about this...", avatar: "/images/reels/claire.jpg", video: "/videos/reel-claire.mp4", counts: ["937K", "25K", "15.5K", "100.5K"] },
];

const icon = (d: ReactNode, size = 16) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="text-white" aria-hidden>
    {d}
  </svg>
);
const ACTIONS = [
  icon(<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" />),
  icon(<path d="M12 4a8 8 0 0 1 6.9 12l1.1 4-4-1.1A8 8 0 1 1 12 4z" />),
  icon(<path d="m17 2 3 3-3 3M20 5H8a4 4 0 0 0-4 4v1M7 22l-3-3 3-3M4 19h12a4 4 0 0 0 4-4v-1" />),
  icon(<path d="M21 3 3 10l7 3 3 7z M10 13l11-10" />),
];

function ReelCard({ r }: { r: Reel }) {
  return (
    <div className={s.reel}>
      <video className={s.video} src={r.video} autoPlay muted loop playsInline preload="metadata" aria-hidden />
      <div className={s.overlay} />

      <div className={s.actions}>
        {ACTIONS.map((a, i) => (
          <span key={i} className={s.action}>
            {a}
            {r.counts[i]}
          </span>
        ))}
        <span className="text-[10px] leading-none tracking-widest text-white">•••</span>
      </div>

      <div className={s.meta}>
        <div className="flex items-center gap-1.5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.avatar} alt="" className="size-[18px] rounded-full object-cover" />
          <span className="text-[9px] font-medium tracking-[0.03em]">{r.user}</span>
          <svg viewBox="0 0 24 24" width={9} height={9} aria-hidden>
            <circle cx="12" cy="12" r="10" fill="#d9d9d9" />
            <path d="m7.5 12.5 3 3 6-6" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={s.follow}>Follow</span>
        </div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="truncate text-[9px] text-white/90">{r.caption}</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={r.avatar} alt="" className="size-4 shrink-0 rounded-[3px] object-cover ring-1 ring-white/70" />
        </div>
      </div>
    </div>
  );
}

/* Dummy company wordmarks (replace with real client logos). */
const logos: ReactNode[] = [
  <span key="nova" className="text-[26px] font-semibold tracking-[0.06em]">NOVA</span>,
  <svg key="loop" viewBox="0 0 64 28" width={58} height={26} fill="none" stroke="currentColor" strokeWidth="5" aria-label="Loop">
    <path d="M14 5a9 9 0 1 0 0 18c5 0 8-4 11-9s6-9 11-9 8 4 8 9-3 9-8 9-8-4-11-9" />
  </svg>,
  <span key="mello" className="text-[26px] font-semibold tracking-[-0.06em]">MELLO</span>,
  <span key="nimbus" className="flex items-center gap-2 text-[26px] font-semibold tracking-[-0.03em]">
    <svg viewBox="0 0 24 24" width={26} height={26} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden>
      <path d="M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5" />
    </svg>
    Nimbus
  </span>,
  <span key="global" className="flex items-center gap-2 text-[24px] font-semibold tracking-[-0.03em]">
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
      <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z" />
    </svg>
    GlobalBank
  </span>,
  <span key="fulcon" className="text-[24px] font-semibold tracking-[-0.02em]">Fulcon</span>,
  <span key="nuri" className="text-[22px] font-bold tracking-[-0.02em]">NURI</span>,
];

export default function ClientReels() {
  // one set = 5 reels × (239 + 40) px; at 40px/s ≈ 35s per loop (matches reference speed)
  const reelDuration = `${(reels.length * 279) / 40}s`;

  return (
    <section aria-label="Client reels" className="py-20">
      {/* heading — same style as the services section */}
      <div className="mx-auto mb-[60px] max-w-[1200px] px-4">
        <span className="inline-flex rounded-md border border-border bg-card px-2.5 py-[5px] text-[14px] leading-[16.8px] text-foreground">
          Client testimonials
        </span>
        <h2 className="mt-5 text-[36px] font-medium leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[50px] sm:leading-[60px]">
          Loved by creators and brands
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[18px] leading-[27px] tracking-[-0.02em] text-foreground/80">
          Real stories from the people we help show up, stand out, and grow online.
        </p>
      </div>

      <div className={s.viewport}>
        <div className={s.track} style={{ "--duration": reelDuration } as CSSProperties}>
          {[0, 1, 2].map((copy) => (
            <div key={copy} className={s.set} aria-hidden={copy > 0}>
              {reels.map((r) => (
                <ReelCard key={r.user} r={r} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="mt-16 text-center text-[14px] text-[#8e8e8e]">Companies that have worked with us:</p>
      <div className={`mx-auto mt-6 max-w-[900px] ${s.logos}`}>
        <div className={s.track} style={{ "--duration": "28s" } as CSSProperties}>
          {[0, 1, 2].map((copy) => (
            <div key={copy} className={`${s.logoSet} text-foreground/85`} aria-hidden={copy > 0}>
              {logos}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
