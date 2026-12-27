import Link from "next/link";
import { industries } from "@/data/industries";
import s from "./MegaMenu.module.css";

// Real client logos: own colours in light mode, white in dark mode (see .logo img).
// Use transparent logos only: one with a solid background becomes a white box in dark mode.
// `height` evens out the visual size, since the logos have very different shapes.
const logos: { name: string; src: string; height: number; white?: boolean }[] = [
  { name: "Senergie", src: "/images/clients/senergie.png", height: 30 },
  { name: "S Clinic", src: "/images/clients/s-clinic.webp", height: 24 },
  { name: "Speak Connection", src: "/images/clients/speak-connection.png", height: 28 },
  { name: "Kasia Grusky", src: "/images/clients/kasia-grusky.png", height: 34 },
  { name: "The Belvoir Collection", src: "/images/clients/the-belvoir-collection.webp", height: 38, white: true }, // white file
  { name: "Bonamassa", src: "/images/clients/bonamassa.webp", height: 28 },
  { name: "Oracare Dental Kensington", src: "/images/clients/oracare-dental.png", height: 30 },
  { name: "Be Human Leadership", src: "/images/clients/be-human-leadership.png", height: 44 },
];

const Chevron = () => (
  <svg viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={s.chev} aria-hidden>
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export default function MegaMenu({
  open,
  onEnter,
  onLeave,
  onNavigate,
}: {
  open: boolean;
  onEnter: () => void;
  onLeave: () => void;
  onNavigate: () => void;
}) {
  const cols = [industries.slice(0, 4), industries.slice(4)];
  return (
    <div id="industries-menu" className={s.panel} data-open={open} onMouseEnter={onEnter} onMouseLeave={onLeave}>
      <div className={s.inner}>
        {cols.map((col, c) => (
          <ul key={c}>
            {col.map((i) => (
              <li key={i.slug}>
                <Link href={`/industries/${i.slug}`} className={s.link} onClick={onNavigate} tabIndex={open ? 0 : -1}>
                  <span className={s.dot} />
                  <span className={s.label}>{i.title}</span>
                  <Chevron />
                </Link>
              </li>
            ))}
          </ul>
        ))}

        <div>
          <p className={`text-[28px] font-normal leading-[1.15] tracking-[-0.02em] ${s.heading}`}>
            5-Star Rated,
            <br />
            Trusted by Growing Brands
          </p>
          <div className={s.logos}>
            {logos.map((l) => (
              <div key={l.src} className={s.logo} title={l.name}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.name} style={{ height: l.height }} className={l.white ? s.whiteLogo : undefined} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
