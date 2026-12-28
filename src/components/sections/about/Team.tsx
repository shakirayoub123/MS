import type { CSSProperties } from "react";
import Image from "next/image";
import InView from "@/components/ui/InView";
import SectionHeader from "@/components/ui/SectionHeader";
import { members } from "@/data/team";
import s from "./Team.module.css";

const order = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Team() {
  return (
    <section id="team" aria-label="Our team" className="site-section">
      <div className="site-container">
      <SectionHeader
        align="center"
        eyebrow="Team"
        title="The people behind your project"
        titleClassName="text-balance"
        description="A small team that plans, designs and builds your website, software and marketing."
        descriptionClassName="max-w-[560px] text-balance"
      />

      <InView>
        <ul className={`section-content ${s.grid}`}>
          {members.map((m, i) => (
            <li key={m.photo} className={s.card} style={order(i)}>
              <Image
                src={m.photo}
                alt=""
                fill
                sizes="(min-width: 1200px) 279px, (min-width: 810px) 25vw, 50vw"
                className="object-cover"
              />
              <div className={s.info}>
                <h3>{m.name}</h3>
                <p>{m.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </InView>
      </div>
    </section>
  );
}
