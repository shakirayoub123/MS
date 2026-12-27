import type { CSSProperties, ReactNode } from "react";
import s from "./ServicesGrid.module.css";
import CodeTyper from "./services/CodeTyper";
import Link from "next/link";
import SectionHeader from "@/components/ui/SectionHeader";
import HorizontalPin from "./services/HorizontalPin";
import { services } from "@/data/services";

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
function SearchMock() {
  return (
    <Window>
      <div className={`flex flex-1 flex-col gap-1.5 p-2 ${s.panel}`}>
        {/* search bar */}
        <div className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 ${s.searchBar}`}>
          <svg viewBox="0 0 24 24" width={10} height={10} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" className={s.dim} aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span className={`text-[9.5px] ${s.text}`}>best web agency near me</span>
          <span className={s.caretSm} />
        </div>
        {/* AI answer */}
        <span className={s.aiChip}>✦ AI Overview · cites yourbrand.com</span>
        {/* results: your site climbs to #1 */}
        <div className="relative h-[60px]">
          <div className={`${s.result} ${s.resA}`}>
            <span className={s.fav} />
            <span className={`${s.line} w-[55%]`} />
          </div>
          <div className={`${s.result} ${s.resB}`}>
            <span className={s.fav} />
            <span className={`${s.line} w-[45%]`} />
          </div>
          <div className={`${s.result} ${s.resYou}`}>
            <span className={s.rank} />
            <span className={`text-[9.5px] font-medium ${s.text}`}>yourbrand.com</span>
            <span className={s.upSm}>▲</span>
          </div>
        </div>
      </div>
    </Window>
  );
}

function DevMock() {
  const bars = [40, 62, 48, 78, 92];
  return (
    <Window>
      <div className="w-[56%] overflow-hidden">
        <CodeTyper />
      </div>
      <div className={`flex flex-1 flex-col p-2 ${s.panel}`}>
        <span className={`text-[9px] ${s.dim}`}>Leads this month</span>
        <span className="mt-0.5 flex items-baseline gap-1.5">
          <span className={`text-[18px] font-semibold leading-none ${s.text}`}>128</span>
          <span className={s.up}>+24%</span>
        </span>
        <div className="mt-auto flex h-[46px] items-end gap-1.5">
          {bars.map((h, i) => (
            <span key={i} className={s.growBar} style={{ "--h": `${h}%`, animationDelay: `${i * 0.12}s` } as CSSProperties} />
          ))}
        </div>
      </div>
    </Window>
  );
}

const PRODUCTS = [
  { name: "Linen shirt", price: "$48", tint: "linear-gradient(135deg,#dfe6ff,#b9c6ff)" },
  { name: "Canvas tote", price: "$32", tint: "linear-gradient(135deg,#ffe6d6,#ffc6a8)" },
  { name: "Wool cap", price: "$24", tint: "linear-gradient(135deg,#dcf3e4,#b3e2c4)" },
];

function WebsiteMock() {
  return (
    <Window>
      <div className={`relative flex flex-1 flex-col gap-1.5 p-2 ${s.panel}`}>
        {/* cursor clicks "Shop now" → cart count pops → toast */}
        <span aria-hidden className={s.cursor}>
          <svg viewBox="0 0 24 24" width={14} height={14}>
            <path d="M5 3l14 8-6 1.5L10 19z" fill="#111" stroke="#fff" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </span>
        {/* mini nav */}
        <div className="flex items-center gap-2">
          <span className={`text-[9px] font-semibold tracking-[-0.02em] ${s.text}`}>yourbrand</span>
          <span className={`ml-auto text-[7.5px] ${s.dim}`}>Shop</span>
          <span className={`text-[7.5px] ${s.dim}`}>About</span>
          <span className={`text-[7.5px] ${s.dim}`}>Contact</span>
          <span className={`relative grid size-4 place-items-center ${s.text}`}>
            <svg viewBox="0 0 24 24" width={12} height={12} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 7h14l-1.5 9h-11zM9 7a3 3 0 0 1 6 0" />
            </svg>
            <span className={s.cartBadge}>
              <i className={s.countA}>1</i>
              <i className={s.countB}>2</i>
            </span>
          </span>
        </div>
        {/* hero */}
        <div className="mt-0.5 flex gap-2">
          <div className="flex flex-1 flex-col pt-0.5">
            <span className={`text-[11px] font-semibold leading-[12px] tracking-[-0.03em] ${s.text}`}>New season,<br />new look.</span>
            <span className={`mt-1 text-[7.5px] ${s.dim}`}>Free shipping over $50</span>
            <span className={s.ctaPill}>Shop now</span>
          </div>
          <span className={`${s.tile} ${s.shimmer} ${s.heroImg} h-[50px] w-[42%]`} />
        </div>
        {/* products */}
        <div className="mt-0.5 flex gap-1.5">
          {PRODUCTS.map((p, i) => (
            <div key={p.name} className={`flex flex-1 flex-col gap-0.5 ${s.product}`} style={{ animationDelay: `${i * 0.15}s` }}>
              <span className={`${s.tile} ${s.shimmer} h-[26px]`} style={{ background: p.tint, animationDelay: `${i * 0.25}s` }} />
              <span className={`text-[7px] leading-[9px] ${s.dim}`}>{p.name}</span>
              <span className={`text-[7.5px] font-semibold leading-[9px] ${s.text}`}>{p.price}</span>
            </div>
          ))}
        </div>
        <span className={s.cartToast}>✓ Added to cart</span>
      </div>
    </Window>
  );
}

const NODE_ICONS: Record<string, ReactNode> = {
  "New lead": <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 20c0-3.3 3.6-5 8-5s8 1.7 8 5" />,
  "AI qualifies": <path d="M12 3v3M12 18v3M3 12h3M18 12h3M6 6l2 2M16 16l2 2M6 18l2-2M16 8l2-2M12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />,
  "Add to CRM": <><rect x="4" y="4" width="16" height="16" rx="3" /><path d="M8 12l3 3 5-6" /></>,
};

function AutomationMock() {
  const nodes = Object.keys(NODE_ICONS);
  return (
    <Window>
      <div className={`flex flex-1 flex-col gap-2.5 p-2 ${s.panel}`}>
        {/* workflow */}
        <div className="flex items-center">
          {nodes.map((n, i) => (
            <div key={n} className="contents">
              <span className={s.node}>
                <svg viewBox="0 0 24 24" width={11} height={11} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {NODE_ICONS[n]}
                </svg>
                {n}
              </span>
              {i < nodes.length - 1 && <span className={s.wire} style={{ "--d": `${i * 0.9}s` } as CSSProperties} />}
            </div>
          ))}
        </div>
        {/* chat: question → AI typing → reply → synced to CRM */}
        <div className="flex flex-col gap-1.5">
          <span className={`${s.bubble} self-end text-[9.5px] ${s.text}`}>Can I book a demo?</span>
          <span className={`${s.bubble} ${s.bubbleAi} relative self-start text-[9.5px] ${s.text}`}>
            <span className={s.typing}>
              <i />
              <i />
              <i />
            </span>
            <span className={s.reply}>Booked for Tue, 3pm ✓</span>
          </span>
          <span className={s.toast}>
            <svg viewBox="0 0 24 24" width={10} height={10} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="m5 12 5 5 9-10" />
            </svg>
            Lead added to CRM
          </span>
        </div>
      </div>
    </Window>
  );
}

/* ---------- section ---------- */
const MOCKS: Record<string, ReactNode> = {
  "website-development": <WebsiteMock />,
  "custom-software": <DevMock />,
  "ai-automation": <AutomationMock />,
  "seo-aeo-geo": <SearchMock />,
};

export default function ServicesGrid() {
  return (
    <section id="services" aria-label="Services" className={s.section}>
      <HorizontalPin
        header={
          <SectionHeader
            eyebrow="Services"
            eyebrowStyle="badge"
            title="Your path to excellence"
            description="Websites, custom software, AI automation and search visibility, all under one roof."
            descriptionClassName="max-w-[600px]"
          />
        }
      >
        {services.map((svc) => (
          <Link key={svc.slug} href={`/services/${svc.slug}`} className={`${s.card} ${s.serviceCard}`}>
            {MOCKS[svc.slug]}
            <h3 className="heading-card mt-10 min-h-[58px]">{svc.title}</h3>
            <p className="text-body mt-1.5">{svc.excerpt}</p>
          </Link>
        ))}
      </HorizontalPin>
    </section>
  );
}
