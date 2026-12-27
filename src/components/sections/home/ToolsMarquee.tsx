import {
  siFigma, siWordpress, siShopify, siNextdotjs, siFlutter, siSupabase,
  siClaude, siN8n, siZapier, siHubspot, siGoogleanalytics, siGooglesearchconsole,
} from "simple-icons";
import s from "./ToolsMarquee.module.css";

type Icon = { title: string; hex: string; path: string };

// Tools we build with — icons from simple-icons (CC0).
const tools: { icon: Icon; name: string; use: string }[] = [
  { icon: siFigma, name: "Figma", use: "UI & UX design" },
  { icon: siWordpress, name: "WordPress", use: "Business websites" },
  { icon: siShopify, name: "Shopify", use: "Online stores" },
  { icon: siNextdotjs, name: "Next.js", use: "Web apps" },
  { icon: siFlutter, name: "Flutter", use: "Mobile apps" },
  { icon: siSupabase, name: "Supabase", use: "Databases and logins" },
  { icon: siClaude, name: "Claude", use: "AI chatbots" },
  { icon: siN8n, name: "n8n", use: "Workflow automation" },
  { icon: siZapier, name: "Zapier", use: "App integrations" },
  { icon: siHubspot, name: "HubSpot", use: "Leads and CRM" },
  { icon: siGoogleanalytics, name: "Google Analytics", use: "Traffic reports" },
  { icon: siGooglesearchconsole, name: "Search Console", use: "Google rankings" },
];

// Black brand marks (Next.js…) follow the text colour so they stay visible in dark mode.
const colorFor = (hex: string) => (hex === "000000" ? "currentColor" : `#${hex}`);

function PointingHand() {
  return (
    <svg viewBox="0 0 48 48" width={44} height={44} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="shrink-0 text-foreground">
      <path d="M6 22c0-3 2-5 5-5h7l-2-4c-1-2 0-4 2-4.5 1.5-.4 2.8.3 3.6 1.6L26 17h14a3 3 0 0 1 0 6H30" />
      <path d="M30 23h3a3 3 0 0 1 0 6h-3M30 29h2a3 3 0 0 1 0 6h-2M30 35h1a2.5 2.5 0 0 1 0 5H16c-6 0-10-4-10-9v-9" />
    </svg>
  );
}

export default function ToolsMarquee() {
  return (
    <section id="tools" aria-label="Tools we build with" className={`px-4 py-24 ${s.section}`}>
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <h2 className="heading-section flex items-center gap-5">
            <PointingHand />
            The tools we build with
          </h2>
          <p className="max-w-[420px] text-[16px] leading-[25.92px] tracking-[-0.004em] text-muted lg:pt-1.5">
            Every site comes with its own logins for these, so nothing is locked to us.
          </p>
        </div>

        <ul className={`mt-[45px] ${s.tray}`}>
          {tools.map((t) => (
            <li key={t.name} className={s.card}>
              <svg viewBox="0 0 24 24" width={32} height={32} fill={colorFor(t.icon.hex)} role="img" aria-label={t.icon.title} className="text-foreground">
                <path d={t.icon.path} />
              </svg>
              <div className="mt-6">
                <p className="text-[17px] font-medium leading-[22px] tracking-[-0.01em] text-foreground">{t.name}</p>
                <p className={`mt-1 text-[14px] leading-[18.9px] ${s.sub}`}>{t.use}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
