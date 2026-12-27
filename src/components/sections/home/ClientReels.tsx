"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import s from "./ClientReels.module.css";

type Testimonial = {
  id: string;
  /** Client / business name — fill in when known. */
  name?: string;
  duration: string;
};

// Real client video testimonials (compressed for web: full clip + 6s muted preview + poster).
const testimonials: Testimonial[] = [
  { id: "t01", duration: "0:49" },
  { id: "t02", duration: "0:36" },
  { id: "t03", duration: "1:36", name: "Seven Studios" },
  { id: "t04", duration: "2:06" },
  { id: "t05", duration: "0:50" },
  { id: "t06", duration: "0:59" },
  { id: "t08", duration: "1:01" },
  { id: "t09", duration: "0:36" },
  { id: "t10", duration: "0:45" },
  { id: "t11", duration: "1:23" },
  { id: "t13", duration: "1:39" },
];

const src = (id: string, kind: "full" | "preview" | "poster") =>
  `/videos/testimonials/${id}${kind === "preview" ? "-preview.mp4" : kind === "poster" ? ".jpg" : ".mp4"}`;

function ReelCard({ t, onOpen }: { t: Testimonial; onOpen: () => void }) {
  return (
    <button type="button" className={s.reel} onClick={onOpen} aria-label={`Play ${t.name ?? "client"} testimonial with sound (${t.duration})`}>
      <video
        className={s.video}
        src={src(t.id, "preview")}
        poster={src(t.id, "poster")}
        muted
        loop
        playsInline
        preload="none"
        data-preview
        aria-hidden
      />
      <span className={s.overlay} />

      <span className={s.meta}>
        <span className="flex items-center gap-1.5 text-[11px] font-medium tracking-[0.02em]">
          <svg viewBox="0 0 24 24" width={12} height={12} aria-hidden>
            <circle cx="12" cy="12" r="10" fill="#fff" />
            <path d="m7.5 12.5 3 3 6-6" fill="none" stroke="#111" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {t.name ?? "Client testimonial"}
        </span>
        <span className="mt-2 flex items-center justify-between">
          <span className={s.chip}>
            <svg viewBox="0 0 24 24" width={11} height={11} fill="currentColor" aria-hidden>
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
            Watch with sound
          </span>
          <span className="text-[11px] text-white/80">{t.duration}</span>
        </span>
      </span>
    </button>
  );
}

function Lightbox({ t, onClose }: { t: Testimonial; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className={s.lightbox} role="dialog" aria-modal="true" aria-label={`${t.name ?? "Client"} testimonial`} onClick={onClose}>
      <div className={s.player} onClick={(e) => e.stopPropagation()}>
        <video src={src(t.id, "full")} poster={src(t.id, "poster")} controls autoPlay playsInline className="size-full object-contain" />
        <button ref={closeRef} type="button" onClick={onClose} className={s.close} aria-label="Close video">
          <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      </div>
    </div>
  );
}

export default function ClientReels() {
  const [active, setActive] = useState<Testimonial | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setActive(null), []);

  // Only play previews that are on screen (saves battery/CPU), pause the rest.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const videos = [...root.querySelectorAll<HTMLVideoElement>("video[data-preview]")];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          const v = e.target as HTMLVideoElement;
          if (e.isIntersecting && !reduce) {
            if (v.preload === "none") v.preload = "auto";
            v.play().catch(() => {});
          } else v.pause();
        }),
      { threshold: 0.25 },
    );
    videos.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);

  // pause previews while the lightbox is open
  useEffect(() => {
    const vids = rootRef.current?.querySelectorAll<HTMLVideoElement>("video[data-preview]") ?? [];
    if (active) vids.forEach((v) => v.pause());
  }, [active]);

  // one set = 11 reels × (239 + 40) px; at 40px/s
  const duration = `${(testimonials.length * 279) / 40}s`;

  return (
    <section id="testimonials-video" aria-label="Client video testimonials" className="py-20">
      <div className="mx-auto mb-[60px] max-w-[1200px] px-4">
        <span className="inline-flex rounded-md border border-border bg-card px-2.5 py-[5px] text-[14px] leading-[16.8px] text-foreground">
          Client testimonials
        </span>
        <h2 className="heading-section mt-5">Loved by creators and brands</h2>
        <p className="text-lead mt-4 max-w-[600px]">
          Real stories from the people we help show up, stand out, and grow online. Tap any video to watch with sound.
        </p>
      </div>

      <div ref={rootRef} className={s.viewport}>
        <div className={s.track} style={{ "--duration": duration } as CSSProperties}>
          {[0, 1].map((copy) => (
            <div key={copy} className={s.set} aria-hidden={copy > 0 ? true : undefined} inert={copy > 0 ? true : undefined}>
              {testimonials.map((t) => (
                <ReelCard key={t.id} t={t} onOpen={() => setActive(t)} />
              ))}
            </div>
          ))}
        </div>
      </div>

      {active && <Lightbox t={active} onClose={close} />}
    </section>
  );
}
