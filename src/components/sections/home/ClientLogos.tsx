import InView from "@/components/ui/InView";
import type { CSSProperties } from "react";
import styles from "./ClientLogos.module.css";
import SectionHeader from "@/components/ui/SectionHeader";

type Client = {
  name: string;
  logo: string;
  /** Logo is only a symbol → show the client name next to it. */
  withName?: boolean;
  /** White logo → flip to dark on the light page (left as-is in dark mode). */
  invert?: boolean;
};

// Clients we've worked with (logos supplied by Mir Web).
const clients: Client[] = [
  { name: "Senergie", logo: "/images/clients/senergie.png" },
  { name: "Be Human Leadership", logo: "/images/clients/be-human-leadership.png" },
  { name: "S Clinic", logo: "/images/clients/s-clinic.webp" },
  { name: "The Belvoir Collection", logo: "/images/clients/the-belvoir-collection.webp", invert: true },
  { name: "Phambili Coaching", logo: "/images/clients/phambili-coaching.png" },
  { name: "Clarity Within", logo: "/images/clients/clarity-within.png", withName: true },
  { name: "The Wellbeing", logo: "/images/clients/the-wellbeing.png", withName: true },
  { name: "Helle Køster", logo: "/images/clients/helle-koster.svg" },
  { name: "Rasenberger Media", logo: "/images/clients/rasenberger-media.png" },
  { name: "Speak Connection", logo: "/images/clients/speak-connection.png" },
  { name: "The Change Canvas", logo: "/images/clients/the-change-canvas.webp" },
  { name: "Kasia Grusky", logo: "/images/clients/kasia-grusky.png" },
  { name: "Client", logo: "/images/clients/client-13.png" },
  { name: "Mashar", logo: "/images/clients/mashar.svg", withName: true },
  { name: "Madeline Miller", logo: "/images/clients/madeline-miller.webp" },
  { name: "Silverbow Strategies", logo: "/images/clients/silverbow-strategies.webp", withName: true },
  { name: "Client", logo: "/images/clients/client-17.png" },
  { name: "Rashmi", logo: "/images/clients/rashmi.png", withName: true },
  { name: "Oracare Dental Kensington", logo: "/images/clients/oracare-dental.png" },
  { name: "Albasar", logo: "/images/clients/albasar.png", withName: true },
  { name: "Seven Studios", logo: "/images/clients/seven-studios.png", withName: true },
  { name: "Bonamassa", logo: "/images/clients/bonamassa.webp" },
  { name: "Client", logo: "/images/clients/client-23.png" },
  { name: "Career Reform", logo: "/images/clients/career-reform.png" },
];

const rows: { items: Client[]; duration: string; direction: "normal" | "reverse" }[] = [
  { items: clients.slice(0, 8), duration: "40s", direction: "normal" },
  { items: clients.slice(8, 16), duration: "44s", direction: "reverse" },
  { items: clients.slice(16), duration: "36s", direction: "normal" },
];

function Pill({ c }: { c: Client }) {
  return (
    <li className={styles.pill} title={c.name === "Client" ? undefined : c.name}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={c.logo}
        alt={c.name === "Client" ? "Client logo" : c.name}
        loading="lazy"
        className={`${c.withName ? styles.mark : styles.logo} ${c.invert ? styles.invert : ""}`}
      />
      {c.withName && <span>{c.name}</span>}
    </li>
  );
}

export default function ClientLogos() {
  return (
    <section id="clients" aria-label="Our clients" className="site-section">
      <div className="site-container">
        <SectionHeader
          align="center"
          eyebrow="Our clients"
          title="Trusted by Businesses Across Industries."
          titleClassName="lg:whitespace-nowrap"
          description="Trusted by businesses worldwide to deliver impactful digital solutions and lasting partnerships."
          descriptionClassName="max-w-[640px] lg:max-w-none lg:whitespace-nowrap"
        />
      </div>

      {/* Ticker rows (edges fade out) */}
      <InView className={`reveal site-container section-content ${styles.rows}`}>
        {rows.map((row, r) => (
          <div
            key={r}
            className={styles.row}
            style={{ "--duration": row.duration, "--direction": row.direction } as CSSProperties}
          >
            {/* 3 copies so the loop never shows a gap */}
            {[0, 1, 2].map((copy) => (
              <ul key={copy} className={styles.track} aria-hidden={copy > 0}>
                {row.items.map((c, i) => (
                  <Pill key={`${c.logo}-${i}`} c={c} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </InView>
    </section>
  );
}
