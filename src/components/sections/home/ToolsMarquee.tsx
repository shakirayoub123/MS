import type { CSSProperties } from "react";
import {
  siFigma, siFramer, siWebflow, siWordpress, siShopify, siWoocommerce, siNextdotjs, siReact,
  siTailwindcss, siFlutter, siFirebase, siStripe, siGoogleads, siGoogleanalytics,
  siGooglesearchconsole, siGoogletagmanager, siSemrush, siMeta, siInstagram, siTiktok,
  siYoutube, siSnapchat, siHubspot, siMailchimp,
} from "simple-icons";
import s from "./ToolsMarquee.module.css";

type Icon = { title: string; hex: string; path: string };

// Tools we build and grow with (icons: simple-icons, CC0).
const rows: { icons: Icon[]; duration: string; direction: "normal" | "reverse" }[] = [
  {
    duration: "60s",
    direction: "normal",
    icons: [siFigma, siFramer, siWebflow, siWordpress, siShopify, siWoocommerce, siNextdotjs, siReact, siTailwindcss, siFlutter, siFirebase, siStripe],
  },
  {
    duration: "60s",
    direction: "reverse",
    icons: [siGoogleads, siGoogleanalytics, siGooglesearchconsole, siGoogletagmanager, siSemrush, siMeta, siInstagram, siTiktok, siYoutube, siSnapchat, siHubspot, siMailchimp],
  },
];

// Black brand marks (Next.js, TikTok…) follow the text colour so they stay visible in dark mode.
const colorFor = (hex: string) => (hex === "000000" ? "currentColor" : `#${hex}`);

function Tile({ icon }: { icon: Icon }) {
  return (
    <div className={s.tile}>
      <svg viewBox="0 0 24 24" width={44} height={44} fill={colorFor(icon.hex)} role="img" aria-label={icon.title} className="text-foreground">
        <path d={icon.path} />
      </svg>
      <span className="text-[14px] font-medium tracking-[-0.01em] text-foreground/80">{icon.title}</span>
    </div>
  );
}

export default function ToolsMarquee() {
  return (
    <section id="tools" aria-label="Tools and technologies" className={`py-24 ${s.section}`}>
      <p className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 text-[20px] tracking-[0.1em] text-foreground">
        <span className="size-2.5 rounded-full bg-[#4f46e5] shadow-[0_0_12px_2px_rgba(79,70,229,0.6)]" />
        Tools &amp; Technologies
      </p>

      <div className="mt-14 flex flex-col gap-[70px]">
        {rows.map((row, r) => (
          <div key={r} className={s.viewport}>
            <div
              className={s.track}
              style={{ "--duration": row.duration, "--direction": row.direction, marginLeft: r === 1 ? -106 : 0 } as CSSProperties}
            >
              {[0, 1].map((copy) => (
                <div key={copy} className={s.set} aria-hidden={copy > 0}>
                  {row.icons.map((icon) => (
                    <Tile key={icon.title} icon={icon} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
