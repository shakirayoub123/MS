import Link from "next/link";
import type { ReactNode } from "react";
import { industries } from "@/data/industries";
import s from "./MegaMenu.module.css";

// Placeholder client wordmarks — swap for real client logos (with permission).
const logos: ReactNode[] = [
  <span key="1" className="text-[11px] font-normal tracking-[0.06em]">NORTHWIND</span>,
  <span key="2" className="text-[18px] font-bold tracking-[0.02em]">GLX</span>,
  <span key="3" className="text-[14px] font-semibold tracking-[-0.02em]">SkillPath</span>,
  <span key="4" className="text-[14px] font-medium tracking-[-0.01em]">mediaNova</span>,
  <span key="5" className="text-[18px] font-semibold tracking-[-0.03em]">ORBIT</span>,
  <span key="6" className="text-[15px] font-light tracking-[-0.01em]">flyhigh</span>,
  <span key="7" className="text-[18px] font-bold italic tracking-[-0.06em]">exo</span>,
  <span key="8" className="text-[13px] font-medium tracking-[0.06em]">ALBIRR</span>,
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
            {logos.map((l, i) => (
              <div key={i} className={s.logo}>
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
