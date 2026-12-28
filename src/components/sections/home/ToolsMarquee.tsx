import type { CSSProperties } from "react";
import {
  siFigma, siFramer, siWebflow, siWordpress, siShopify,
  siWoocommerce, siNextdotjs, siReact, siFlutter, siTailwindcss,
  siNodedotjs, siMongodb, siFirebase, siSupabase, siTypescript,
  siGit, siGithub, siVercel, siCloudflare, siStripe,
  siGoogleanalytics, siGooglesearchconsole, siSemrush, siGoogleads, siMeta,
  siHubspot, siMailchimp, siClaude, siN8n, siZapier,
} from "simple-icons";
import SectionHeader from "@/components/ui/SectionHeader";
import ToolsStage from "./ToolsStage";
import s from "./ToolsMarquee.module.css";

type Icon = { title: string; hex: string; path: string };
type Tool = { icon: Icon; name: string; use: string; viewBox?: string };

// Tools we build with — icons from simple-icons (CC0). One array per moving row.
// `viewBox` crops an icon: WooCommerce is a long wordmark, so only its "Woo" bubble is shown.
const rows: Tool[][] = [
  [
    { icon: siFigma, name: "Figma", use: "UI & UX design" },
    { icon: siFramer, name: "Framer", use: "Interactive websites" },
    { icon: siWebflow, name: "Webflow", use: "Marketing websites" },
    { icon: siWordpress, name: "WordPress", use: "Business websites" },
    { icon: siShopify, name: "Shopify", use: "Online stores" },
    { icon: siWoocommerce, name: "WooCommerce", use: "WordPress stores", viewBox: "0 7.85 8.3 8.3" },
    { icon: siNextdotjs, name: "Next.js", use: "Web apps" },
    { icon: siReact, name: "React", use: "User interfaces" },
    { icon: siFlutter, name: "Flutter", use: "Mobile apps" },
    { icon: siTailwindcss, name: "Tailwind CSS", use: "Styling" },
  ],
  [
    { icon: siNodedotjs, name: "Node.js", use: "Backend and APIs" },
    { icon: siMongodb, name: "MongoDB", use: "Databases" },
    { icon: siFirebase, name: "Firebase", use: "App backend" },
    { icon: siSupabase, name: "Supabase", use: "Databases and logins" },
    { icon: siTypescript, name: "TypeScript", use: "Reliable code" },
    { icon: siGit, name: "Git", use: "Version control" },
    { icon: siGithub, name: "GitHub", use: "Code hosting" },
    { icon: siVercel, name: "Vercel", use: "Fast hosting" },
    { icon: siCloudflare, name: "Cloudflare", use: "Speed and security" },
    { icon: siStripe, name: "Stripe", use: "Online payments" },
  ],
  [
    { icon: siGoogleanalytics, name: "Google Analytics", use: "Traffic reports" },
    { icon: siGooglesearchconsole, name: "Search Console", use: "Google rankings" },
    { icon: siSemrush, name: "Semrush", use: "SEO research" },
    { icon: siGoogleads, name: "Google Ads", use: "Search ads" },
    { icon: siMeta, name: "Meta", use: "Social ads" },
    { icon: siHubspot, name: "HubSpot", use: "Leads and CRM" },
    { icon: siMailchimp, name: "Mailchimp", use: "Email marketing" },
    { icon: siClaude, name: "Claude", use: "AI chatbots" },
    { icon: siN8n, name: "n8n", use: "Workflow automation" },
    { icon: siZapier, name: "Zapier", use: "App integrations" },
  ],
];

// Brand colours that are too faint on one of the themes get a readable version there.
const INK = "var(--foreground)";
const lightFix: Record<string, string> = { "Next.js": INK, Vercel: INK, GitHub: INK, Mailchimp: INK, React: "#149eca" };
const darkFix: Record<string, string> = {
  "Next.js": INK,
  Vercel: INK,
  GitHub: INK,
  Flutter: "#47c5fb",
  Framer: "#4d8aff",
  WordPress: "#3a9cc9",
  WooCommerce: "#b77baa",
  Meta: "#3b8dff",
};

const brandVars = (t: Tool) => {
  const light = lightFix[t.name] ?? `#${t.icon.hex}`;
  const dark = darkFix[t.name] ?? `#${t.icon.hex}`;
  return {
    "--brand-light": light,
    "--brand-dark": dark,
    // hover light: black brands glow in the site's blue on the light theme (black would just look grey)
    "--lit-light": light === INK ? "#0e7fc6" : light,
    "--lit-dark": dark,
  } as CSSProperties;
};

function Card({ t }: { t: Tool }) {
  return (
    <li className={s.card} style={brandVars(t)}>
      {/* the face grows on hover; the <li> keeps its place in the row */}
      <div className={s.face}>
        <svg viewBox={t.viewBox ?? "0 0 24 24"} aria-hidden className={s.icon}>
          <path d={t.icon.path} />
        </svg>
        <div className={s.label}>
          <p className="text-[17px] font-medium leading-[22px] tracking-[-0.01em] text-foreground">{t.name}</p>
          <p className={`mt-1 text-[14px] leading-[18.9px] ${s.sub}`}>{t.use}</p>
        </div>
      </div>
    </li>
  );
}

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
    <section id="tools" aria-label="Tools we build with" className={`site-section ${s.section}`}>
      <div className="site-container">
        <SectionHeader
          title={
            <>
              <PointingHand />
              The tools and technologies behind our work
            </>
          }
          titleClassName="flex items-center gap-5"
          description="Trusted platforms we use to design, build and grow your business."
        />

        <ToolsStage className={`section-content ${s.tray}`}>
          <div className={s.rows}>
            {rows.map((row, r) => (
              <div key={r} data-row className={s.row} style={{ "--n": row.length } as CSSProperties}>
                {/* 2 copies so the loop never shows a gap */}
                {[0, 1].map((copy) => (
                  <ul key={copy} className={s.track} aria-hidden={copy > 0}>
                    {row.map((t) => (
                      <Card key={t.name} t={t} />
                    ))}
                  </ul>
                ))}
              </div>
            ))}
          </div>
        </ToolsStage>
      </div>
    </section>
  );
}
