import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import s from "./AboutHero.module.css";

const title = "A good creative partner makes the complex feel clear.";

export default function AboutHero() {
  return (
    <section aria-label="About us" className="page-hero">
      <div className={`site-container ${s.inner}`}>
        <p className={`section-pill ${s.pill}`}>The studio</p>

        <h1 className="heading-page max-w-[960px]">
          {title.split(" ").map((word, i) => (
            <span key={i}>
              <span className={s.word} style={{ "--i": i } as CSSProperties}>
                {word}
              </span>{" "}
            </span>
          ))}
        </h1>

        <p className="text-intro max-w-[600px] text-balance">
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
