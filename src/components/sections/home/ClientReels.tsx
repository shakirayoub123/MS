"use client";

import InView from "@/components/ui/InView";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type MouseEvent as ReactMouseEvent } from "react";
import s from "./ClientReels.module.css";
import SectionHeader from "@/components/ui/SectionHeader";

type Testimonial = {
  id: string;
  /** Person speaking in the video. */
  person: string;
  /** Client business + logo shown under the video. */
  company: string;
  logo: string;
  duration: string;
};

// Real client video testimonials: hovering a card loops a silent 6s preview; the speaker switches to the full clip with sound.
// Only t03 (Seven Studios) is confirmed. Every other person/company pairing below is a PLACEHOLDER
// (names invented, logos borrowed from our client list) — replace with the real speaker + company before launch.
const testimonials: Testimonial[] = [
  { id: "t01", person: "Sarah Mitchell", company: "Phambili Coaching", logo: "phambili-coaching.png", duration: "0:49" },
  { id: "t02", person: "Claire Dawson", company: "Oracare Dental", logo: "oracare-dental.png", duration: "0:36" },
  { id: "t03", person: "Seven Studios", company: "Seven Studios", logo: "seven-studios.png", duration: "1:36" },
  { id: "t04", person: "Amelia Brooks", company: "Senergie", logo: "senergie.png", duration: "2:06" },
  { id: "t05", person: "Hannah Clarke", company: "Career Reform", logo: "career-reform.png", duration: "0:50" },
  { id: "t06", person: "David Moreau", company: "Bonamassa", logo: "bonamassa.webp", duration: "0:59" },
  { id: "t08", person: "Aisha Rahman", company: "Albasar", logo: "albasar.png", duration: "1:01" },
  { id: "t09", person: "Emma Wilson", company: "The Wellbeing", logo: "the-wellbeing.png", duration: "0:36" },
  { id: "t10", person: "Priya Sharma", company: "Speak Connection", logo: "speak-connection.png", duration: "0:45" },
  { id: "t11", person: "Karim Nassar", company: "Clarity Within", logo: "clarity-within.png", duration: "1:23" },
  { id: "t13", person: "Laura Becker", company: "Rasenberger Media", logo: "rasenberger-media.png", duration: "1:39" },
];

const src = (id: string, kind: "full" | "preview" | "poster") =>
  `/videos/testimonials/${id}${kind === "preview" ? "-preview.mp4" : kind === "poster" ? ".jpg" : ".mp4"}`;

function ReelCard({ t, onOpen }: { t: Testimonial; onOpen: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  // play only while hovered (silent preview loop); the speaker swaps to the full video with sound
  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.preload = "auto";
    v.play().catch(() => {});
  };
  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    if (!muted) {
      // leaving the card ends the sound version and goes back to the silent preview
      v.src = src(t.id, "preview");
      v.muted = true;
      setMuted(true);
    }
    v.currentTime = 0;
  };
  const toggleMute = (e: ReactMouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (muted) {
      v.src = src(t.id, "full");
      v.muted = false;
      v.currentTime = 0;
      v.play().catch(() => {});
      setMuted(false);
    } else {
      v.src = src(t.id, "preview");
      v.muted = true;
      v.play().catch(() => {});
      setMuted(true);
    }
  };

  return (
    <div className={s.reel} onMouseEnter={start} onMouseLeave={stop}>
      <div className={s.media}>
        <div className={s.frame}>
          <video
            ref={videoRef}
            className={s.video}
            src={src(t.id, "preview")}
            poster={src(t.id, "poster")}
            muted
            loop
            playsInline
            preload="none"
            data-reel
            aria-hidden
          />
          <button type="button" className={s.hit} onClick={onOpen} aria-label={`Play ${t.person}, ${t.company} testimonial with sound (${t.duration})`} />
        </div>
        {/* notch cut into the corner, holding the mute toggle */}
        <span className={s.notch}>
          <button type="button" onClick={toggleMute} className={s.mute} aria-label={muted ? "Unmute video" : "Mute video"} aria-pressed={!muted}>
            {muted ? (
              <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                <path d="m22 9-6 6M16 9l6 6" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M11 5 6 9H3v6h3l5 4V5z" />
                <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
              </svg>
            )}
          </button>
        </span>
      </div>

      <div className={s.foot}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/images/clients/${t.logo}`} alt={t.company} className={s.logo} loading="lazy" />
        <p className={s.person}>{t.person}</p>
      </div>
    </div>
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
    <div data-lenis-prevent className={s.lightbox} role="dialog" aria-modal="true" aria-label={`${t.person}, ${t.company} testimonial`} onClick={onClose}>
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

  // pause any playing video while the lightbox is open
  useEffect(() => {
    const vids = rootRef.current?.querySelectorAll<HTMLVideoElement>("video[data-reel]") ?? [];
    if (active) vids.forEach((v) => v.pause());
  }, [active]);

  // one set = 11 reels × (260 + 40) px; at 40px/s
  const duration = `${(testimonials.length * 300) / 40}s`;

  return (
    <section id="testimonials-video" aria-label="Client video testimonials" className="site-section !px-0">
      <div className="mb-[var(--head-gap)] px-[var(--gutter)]">
        <div className="site-container">
          <SectionHeader
            eyebrow="Client testimonials"
            eyebrowStyle="badge"
            title="Loved by creators and brands"
            description="Real stories from the people we help show up, stand out, and grow online. Hover a video to play it, tap the speaker for sound."
            descriptionClassName="max-w-[600px]"
          />
        </div>
      </div>

      <InView className="reveal">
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
      </InView>

      {active && <Lightbox t={active} onClose={close} />}
    </section>
  );
}
