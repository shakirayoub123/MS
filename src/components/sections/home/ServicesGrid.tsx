import type { CSSProperties, ReactNode } from "react";
import s from "./ServicesGrid.module.css";
import CodeTyper from "./services/CodeTyper";

/* ---------- window chrome ---------- */
function Window({ children }: { children: ReactNode }) {
  return (
    <div className={s.window}>
      <div className={s.bar}>
        <span className={s.dot} style={{ background: "#ff5f57" }} />
        <span className={s.dot} style={{ background: "#febc2e" }} />
        <span className={s.dot} style={{ background: "#28c840" }} />
      </div>
      <div className={s.body}>{children}</div>
    </div>
  );
}

/* ---------- mockups ---------- */
function DiscoveryMock() {
  const heights = [16, 8, 20, 26];
  return (
    <Window>
      <div className="flex w-[47%] flex-col gap-1.5">
        <div className={`flex h-[72px] items-end justify-center gap-2 pb-4 ${s.panel}`}>
          {heights.map((h, i) => (
            <span key={i} className={s.chartBar} style={{ height: h, "--i": i } as CSSProperties} />
          ))}
        </div>
        <div className={`flex-1 p-2.5 ${s.panel}`}>
          <div className="mb-2 flex gap-4">
            <span className={`${s.lineStrong} w-10`} />
            <span className={`${s.lineStrong} w-10`} />
          </div>
          <div className="flex flex-col gap-1.5">
            {Array.from({ length: 6 }, (_, i) => (
              <div key={i} className="flex gap-1">
                {[1, 1, 1, 1].map((f, j) => (
                  <span key={j} className={s.line} style={{ flex: f }} />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className={`grid flex-1 place-items-center ${s.panel}`}>
        <svg viewBox="0 0 60 60" width={80} height={80} fill="none" aria-hidden>
          <circle cx="30" cy="30" r="24" stroke="var(--line-strong)" strokeWidth="5" />
          <circle cx="30" cy="30" r="14" stroke="var(--line-strong)" strokeWidth="5" />
          <circle cx="30" cy="30" r="4.5" fill="var(--line-strong)" />
          <g className={s.arrow}>
            <path d="M30 30 50 10" stroke="rgb(var(--accent))" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="50" cy="10" r="2.6" fill="rgb(var(--accent))" />
          </g>
        </svg>
      </div>
    </Window>
  );
}

function DevMock() {
  return (
    <Window>
      <CodeTyper />
    </Window>
  );
}

const ICONS: Record<string, ReactNode> = {
  Security: <path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6z" />,
  Efficiency: <path d="M10 6h10M10 12h10M10 18h10M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" />,
  Speed: <><circle cx="12" cy="12" r="9" /><path d="M12 12l3-3M8 15a5 5 0 0 1 8 0" /></>,
  Accuracy: <><circle cx="12" cy="12" r="9" /><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /></>,
};

function LaunchMock() {
  return (
    <Window>
      <div className={`relative flex-1 p-1 ${s.panel}`}>
        <span aria-hidden className={s.highlight} />
        {Object.entries(ICONS).map(([label, icon]) => (
          <div key={label} className="relative flex h-[26px] items-center gap-2 px-2">
            <span className={`grid size-4 place-items-center rounded ${s.panel}`}>
              <svg viewBox="0 0 24 24" width={11} height={11} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={s.text} aria-hidden>
                {icon}
              </svg>
            </span>
            <span className={`text-[11px] ${s.text}`}>{label}</span>
          </div>
        ))}
      </div>
      <div className={`flex flex-1 flex-col p-2 ${s.panel}`}>
        <span className={`text-[11px] ${s.text}`}>Status:</span>
        <div className="mt-2 flex flex-col items-center gap-2.5">
          <svg viewBox="0 0 24 24" width={28} height={28} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={`${s.text} ${s.spin}`} aria-hidden>
            <path d="M4 10a8 8 0 0 1 14-3l2 2M20 14a8 8 0 0 1-14 3l-2-2" />
            <path d="M20 4v5h-5M4 20v-5h5" />
          </svg>
          <div className={`w-[80%] ${s.progress}`} />
          <span className={`text-[11px] ${s.dim}`}>Updating:</span>
        </div>
      </div>
    </Window>
  );
}

/* ---------- section ---------- */
const steps = [
  {
    title: "Discovery & Analysis",
    text: "We dive deep into your needs, exploring ideas and defining strategies for long-term success.",
    mock: <DiscoveryMock />,
  },
  {
    title: "Development & Test",
    text: "We craft tailored solutions for your goals and rigorously test them for top-notch reliability.",
    mock: <DevMock />,
  },
  {
    title: "Launch & Maintain",
    text: "We deploy your solution seamlessly and ensure its continued performance with ongoing care.",
    mock: <LaunchMock />,
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className={`px-4 py-24 ${s.section}`}>
      <div className="mx-auto max-w-[1200px]">
        <span className={s.badge}>Process</span>
        <h2 className="mt-5 text-[36px] font-medium leading-[1.2] tracking-[-0.02em] text-foreground sm:text-[50px] sm:leading-[60px]">
          Your path to excellence
        </h2>
        <p className="mt-2.5 max-w-[600px] text-[18px] leading-[27px] tracking-[-0.02em] text-foreground/80">
          A simple, effective approach to deliver excellence.
        </p>

        <div className="mt-[60px] grid gap-[30px] md:grid-cols-3">
          {steps.map((st) => (
            <article key={st.title} className={s.card}>
              {st.mock}
              <h3 className="mt-10 text-[22px] leading-[26.4px] tracking-[-0.02em] text-foreground">{st.title}</h3>
              <p className="mt-2.5 text-[16px] leading-[22.4px] tracking-[-0.02em] text-foreground/70">{st.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
