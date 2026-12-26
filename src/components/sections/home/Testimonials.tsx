"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Story = {
  platform: string;
  icon: ReactNode;
  figure: string;
  unit: string;
  quote: string;
  name: string;
  role: string;
  color: string; // card background
  tint: string; // placeholder media tint
  /** Optional media for the left panel, e.g. "/videos/halcyon.mp4" or an image. */
  video?: string;
  image?: string;
};

const ic = (d: ReactNode) => (
  <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    {d}
  </svg>
);
const TikTok = ic(<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.6 2.2 4.2 5 4.5" />);
const Instagram = ic(<><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r=".6" fill="currentColor" /></>);
const YouTube = ic(<><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="m10 9 5 3-5 3z" fill="currentColor" /></>);
const LinkedIn = ic(<><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5V16M8 7.8v.1M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.4-2.6S16 11.4 16 13v3" /></>);

// Dummy testimonials — replace with real client stories before launch.
// Images: public-domain (CC0/PDM) photos from Openverse, placeholders for client media.
const stories: Story[] = [
  { platform: "TikTok · Halcyon Skin", icon: TikTok, figure: "212K", unit: "followers in 6 months", quote: "“We went from 8.4K to 212K followers in six months, and we finally know which videos actually sell.”", name: "Priya Nair", image: "/images/testimonials/halcyon.jpg", role: "Founder · @halcyonskin", color: "#cfe8da", tint: "#9fcbb3" },
  { platform: "Instagram · Bramble Coffee", icon: Instagram, figure: "41", unit: "orders from one Reel", quote: "“Three Reels a week that actually sell. Our best month on Instagram was 41 orders from a single video.”", name: "Elena Ruiz", image: "/images/testimonials/bramble.jpg", role: "Founder · @bramblecoffee", color: "#f9dcc4", tint: "#eeb88d" },
  { platform: "YouTube · Forma Fitness", icon: YouTube, figure: "100K", unit: "subscribers in 120 days", quote: "“Zero to 100K subscribers in four months. The weekly report tells us exactly which hooks to double down on.”", name: "Jordan Hale", image: "/images/testimonials/forma.jpg", role: "Head of Growth · @formafitness", color: "#dcd6f4", tint: "#b4a9e6" },
  { platform: "LinkedIn · Juniper & Co", icon: LinkedIn, figure: "$180K", unit: "pipeline from DMs", quote: "“I film for an hour on Monday. Three of our biggest deals this year started in my LinkedIn DMs.”", name: "Sam Okafor", image: "/images/testimonials/juniper.jpg", role: "Founder · @juniperandco", color: "#d3e7f2", tint: "#a3cbe2" },
  { platform: "Instagram · Marlow Footwear", icon: Instagram, figure: "3.2×", unit: "ROAS on creator ads", quote: "“Creator ads beat our studio shoots on ROAS at a third of the cost, so we moved half the shoot budget.”", name: "Maya Chen", image: "/images/testimonials/marlow.jpg", role: "Head of Brand · @marlowfootwear", color: "#fde7ea", tint: "#f4b8c1" },
];

const ENTER = 560; // px a new card travels up
const STEP_Y = 14; // px each buried card drops
const STEP_S = 0.05; // scale lost per buried card

function Media({ s }: { s: Story }) {
  if (s.video)
    return <video src={s.video} autoPlay muted loop playsInline className="size-full object-cover" />;
  if (s.image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.image} alt="" className="size-full object-cover" />;
  return (
    <div
      className="grid size-full place-items-center"
      style={{ background: `radial-gradient(120% 90% at 30% 20%, ${s.color} 0%, ${s.tint} 70%)` }}
    >
      <span className="grid size-14 place-items-center rounded-full bg-white/70 text-[#1e1e1e] shadow-sm backdrop-blur">
        <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden>
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
    </div>
  );
}

function Card({ s }: { s: Story }) {
  return (
    <div
      className="flex h-full flex-col gap-6 rounded-[28px] p-6 text-[#1e1e1e] md:flex-row"
      style={{ backgroundColor: s.color }}
    >
      <div className="h-[180px] shrink-0 overflow-hidden rounded-[20px] md:h-full md:w-[330px]">
        <Media s={s} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col">
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-white/70 px-2.5 py-1.5 text-[14px] font-medium leading-[19.6px]">
          {s.icon}
          {s.platform}
        </span>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-2.5">
          <span className="text-[48px] font-medium leading-none tracking-[-0.045em] text-[#111] md:text-[64px]">{s.figure}</span>
          <span className="font-serif text-[22px] italic leading-[26.4px] tracking-[-0.01em]">{s.unit}</span>
        </p>
        <p className="mt-6 text-[18px] leading-[1.4] md:mt-auto md:text-[22px] md:leading-[30.8px]">{s.quote}</p>
        <div className="mt-6 border-t border-black/10 pt-4 md:mt-auto">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[18px] font-medium leading-[23.4px] tracking-[-0.01em] text-[#111]">{s.name}</p>
              <p className="text-[14px] leading-[20.3px] tracking-[-0.01em] text-[#6f6f6f]">{s.role}</p>
            </div>
            <span className="pb-1 text-[16px] font-medium leading-none tracking-[0.08em]" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const wordsRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const n = stories.length;

    const update = () => {
      raf = 0;
      const track = trackRef.current;
      if (!track) return;
      const rect = track.getBoundingClientRect();
      const total = track.offsetHeight - window.innerHeight;
      const prog = Math.min(Math.max(-rect.top / total, 0), 1);
      const p = prog * (n - 1);

      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        const t = i === 0 ? 1 : Math.min(Math.max(p - (i - 1), 0), 1); // entering
        const depth = Math.min(Math.max(p - i, 0), n - 1 - i); // cards stacked on top
        el.style.transform = `translateY(${ENTER * (1 - t) + STEP_Y * depth}px) scale(${1 - STEP_S * depth})`;
        // become fully opaque early so the card underneath never shows through
        el.style.opacity = String(Math.min(1, t * 3));
      });

      const words = wordsRef.current;
      if (words && !reduce) {
        const travel = words.scrollWidth - window.innerWidth + 160;
        words.style.transform = `translateX(${80 - prog * travel}px)`;
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="testimonials" aria-label="Testimonials">
      {/* tall track; the stage sticks while the cards stack */}
      <div ref={trackRef} className="relative h-[300vh]">
        <div className="sticky top-0 flex h-screen min-h-[640px] flex-col items-center overflow-hidden px-4 pt-[110px] md:pt-[150px]">
          {/* giant background words */}
          <p
            ref={wordsRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[120px] font-semibold leading-none tracking-[-0.05em] text-[#111]/5 will-change-transform dark:text-white/5 md:text-[200px]"
          >
            Kind words from brands we grew
          </p>

          {/* heading */}
          <h2 className="relative text-center text-[34px] font-medium leading-[1.05] tracking-[-0.04em] text-foreground md:text-[48px] md:leading-[50.4px]">
            <svg viewBox="0 0 24 24" width={22} height={22} className="absolute -left-6 -top-4 text-[#f06a2b]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M12 3v6M5 7l4 4M3 14h5" />
            </svg>
            Brands that stopped the{" "}
            <span className="font-serif text-[38px] font-normal italic tracking-[-0.02em] md:text-[52px]">scroll</span>
          </h2>

          {/* card deck */}
          <div className="relative mt-10 h-[560px] w-full max-w-[800px] md:mt-[60px] md:h-[440px]">
            {stories.map((s, i) => (
              <div
                key={s.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="absolute inset-0 origin-bottom will-change-transform"
                style={{ zIndex: i + 1, opacity: i === 0 ? 1 : 0, transform: i === 0 ? undefined : `translateY(${ENTER}px)` }}
              >
                <Card s={s} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
