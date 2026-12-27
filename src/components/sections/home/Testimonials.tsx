"use client";

import { useEffect, useRef } from "react";

type Story = {
  /** Client / business name. */
  name: string;
  service: string;
  industry: string;
  headline: string;
  description: string;
  delivered: string[];
  /** Live project URL — falls back to the portfolio page. */
  url?: string;
  color: string; // card background
  /** Project screenshot for the left panel (preferred) … */
  image?: string;
  /** … otherwise the client logo is shown on a tinted panel. */
  logo?: string;
  video?: string;
};

// Case studies. Phambili copy supplied by Mir Web; the others are DRAFTS — confirm details before launch.
// Add a project screenshot via `image` (e.g. /images/work/phambili.jpg) and a live link via `url`.
const stories: Story[] = [
  {
    name: "Phambili Coaching",
    service: "Website Design",
    industry: "Coaching Industry",
    headline: "A professional digital presence built for a growing coaching business.",
    description:
      "We designed and developed a modern website to showcase coaching services, communicate the brand, and create a better experience for potential clients.",
    delivered: ["Website Design", "Development", "Responsive Design"],
    logo: "/images/clients/phambili-coaching.png",
    image: "/images/blog/design.jpg", // placeholder — swap for a project screenshot
    color: "#cfe8da",
  },
  {
    name: "Oracare Dental Kensington",
    service: "Website Design",
    industry: "Healthcare",
    headline: "A modern dental website that makes booking a visit easy.",
    description:
      "We built a clean, trustworthy site that highlights treatments and the team, with a simple path for new patients to get in touch.",
    delivered: ["Website Design", "Development", "Local SEO"],
    logo: "/images/clients/oracare-dental.png",
    image: "/images/testimonials/juniper.jpg", // placeholder — swap for a project screenshot
    color: "#f9dcc4",
  },
  {
    name: "Seven Studios",
    service: "Website Development",
    industry: "Creative Studio",
    headline: "A bold website for a podcast and content studio.",
    description:
      "We designed and built a site that shows off the studio, its spaces and services, and turns curious visitors into bookings.",
    delivered: ["Website Design", "Development", "Booking Flow"],
    logo: "/images/clients/seven-studios.png",
    image: "/images/work/seven-studios.jpg",
    url: "https://sevenstudios.co.uk",
    color: "#dcd6f4",
  },
  {
    name: "Senergie",
    service: "Website Design",
    industry: "Personal Growth",
    headline: "A calm, credible home online for a personal-growth brand.",
    description:
      "We created a website that explains the approach clearly, builds trust quickly and makes it easy to take the first step.",
    delivered: ["Website Design", "Development", "SEO Setup"],
    logo: "/images/clients/senergie.png",
    image: "/images/blog/brand.jpg", // placeholder — swap for a project screenshot
    color: "#d3e7f2",
  },
  {
    name: "Career Reform",
    service: "Website Design",
    industry: "Education",
    headline: "A clear, structured website for a career guidance service.",
    description:
      "We organised programmes and resources into an easy-to-browse site that helps students and parents find the right support.",
    delivered: ["Website Design", "Development", "Responsive Design"],
    logo: "/images/clients/career-reform.png",
    image: "/images/blog/digital.jpg", // placeholder — swap for a project screenshot
    color: "#fde7ea",
  },
];

const ENTER = 560; // px a new card travels up
const STEP_Y = 14; // px each buried card drops
const STEP_S = 0.05; // scale lost per buried card

function Media({ s }: { s: Story }) {
  if (s.video)
    return <video src={s.video} autoPlay muted loop playsInline className="size-full object-cover" />;
  if (s.image)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={s.image} alt={`${s.name} website`} className="size-full object-cover object-top" />;
  return (
    <div className="grid size-full place-items-center bg-white/70 p-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {s.logo && <img src={s.logo} alt={`${s.name} logo`} className="max-h-[55%] max-w-[75%] object-contain" />}
    </div>
  );
}

function Card({ s }: { s: Story }) {
  return (
    <div
      className="flex h-full flex-col gap-6 rounded-[28px] p-5 text-[#1e1e1e] shadow-[0_30px_60px_-30px_rgba(10,10,69,0.35),inset_0_0_0_1px_rgba(255,255,255,0.6)] md:flex-row md:gap-8 md:p-6"
      style={{ backgroundColor: s.color }}
    >
      <div className="h-[200px] shrink-0 overflow-hidden rounded-[20px] md:h-full md:w-[44%] shadow-[0_12px_30px_-14px_rgba(10,10,69,0.45)]">
        <Media s={s} />
      </div>
      <div className="flex min-w-0 flex-1 flex-col md:py-1">
        {/* tags */}
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full bg-[#0a0a45] px-3 py-1 text-[12.5px] font-medium text-white">{s.service}</span>
          <span className="rounded-full bg-white/60 px-3 py-1 text-[12.5px] font-medium text-[#1e1e1e]">{s.industry}</span>
        </div>
        <p className="mt-5 text-[13px] font-medium uppercase tracking-[0.08em] text-[#0e7fc6]">{s.name}</p>
        <h3 className="mt-2 text-[24px] font-semibold leading-[29px] tracking-[-0.03em] text-[#0a0a1f] md:text-[30px] md:leading-[35px]">
          {s.headline}
        </h3>
        <p className="mt-3 text-[15.5px] leading-[24px] text-[#4a4a48]">{s.description}</p>

        <div className="mt-6 border-t border-black/10 pt-4 md:mt-auto">
          <div className="flex items-center justify-between gap-4">
            <p className="text-[13px] font-medium text-[#111]/60">Services delivered</p>
            <a
              href={s.url ?? "/portfolio"}
              {...(s.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group inline-flex shrink-0 items-center gap-2.5 text-[15px] font-medium text-[#111]"
            >
              View Project
              <span className="grid size-9 place-items-center rounded-full bg-[linear-gradient(90deg,#0a0a45_0%,#0e7fc6_50%,#0a0a45_100%)] bg-size-[200%_100%] bg-position-[0%_center] text-white shadow-[0_0_0_3px_rgba(255,255,255,0.6),inset_0_1px_0_rgba(255,255,255,0.25),0_10px_25px_-8px_rgba(14,127,198,0.45)] transition-[background-position,transform,box-shadow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:bg-position-[100%_center] group-hover:shadow-[0_0_0_3px_rgba(255,255,255,0.8),inset_0_1px_0_rgba(255,255,255,0.3),0_18px_40px_-10px_rgba(14,127,198,0.6)]">
                <svg viewBox="0 0 24 24" width={15} height={15} fill="none" stroke="currentColor" strokeWidth="2.4" className="transition-transform duration-500 group-hover:rotate-45" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
          <ul className="mt-2 flex flex-wrap gap-1.5">
            {s.delivered.map((d) => (
              <li key={d} className="rounded-full border border-black/10 bg-white/50 px-2.5 py-1 text-[12.5px] font-medium text-[#1e1e1e]">
                {d}
              </li>
            ))}
          </ul>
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
        <div className="sticky top-0 flex h-svh flex-col items-center overflow-hidden px-4 pt-[96px] md:pt-[120px]">
          {/* giant background words */}
          <p
            ref={wordsRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-[120px] font-semibold leading-none tracking-[-0.05em] text-[#111]/5 will-change-transform dark:text-white/5 md:text-[200px]"
          >
            Mir Web Solutions · Mir Web Solutions
          </p>

          {/* heading */}
          <h2 className="heading-section relative text-center">
            <svg viewBox="0 0 24 24" width={22} height={22} className="absolute -left-6 -top-4 text-[#f06a2b]" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M12 3v6M5 7l4 4M3 14h5" />
            </svg>
            Brands that stopped the{" "}
            <span className="font-serif font-normal italic tracking-[-0.02em] text-[1.08em]">scroll</span>
          </h2>

          {/* card deck */}
          <div className="relative mt-8 h-[min(560px,calc(100svh-210px))] w-full max-w-[920px] md:mt-10 md:h-[clamp(340px,calc(100svh-270px),440px)]">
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
