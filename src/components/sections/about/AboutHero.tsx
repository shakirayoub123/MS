import type { CSSProperties } from "react";
import { Host_Grotesk } from "next/font/google";
import Button from "@/components/ui/Button";
import s from "./AboutHero.module.css";

const hostGrotesk = Host_Grotesk({ subsets: ["latin"], weight: ["400", "500"], display: "swap" });

const title = "A good creative partner makes the complex feel clear.";

export default function AboutHero() {
  return (
    <section aria-label="About us" className={`${s.hero} ${hostGrotesk.className}`}>
      <div className={s.inner}>
        <p className={s.pill}>The studio</p>

        <h1 className={s.title}>
          {title.split(" ").map((word, i) => (
            <span key={i}>
              <span className={s.word} style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <p className={s.text}>
          Mir Web Solutions is a digital studio working across websites, software, and AI. We help businesses turn
          ambitious ideas into clear, compelling experiences.
        </p>

        <div className={s.actions}>
          <Button href="/contact" avatar>Let’s talk</Button>
          <Button href="/portfolio" variant="soft">See our work</Button>
        </div>
      </div>
    </section>
  );
}
