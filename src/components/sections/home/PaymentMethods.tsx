import type { CSSProperties, ReactNode } from "react";
import styles from "./PaymentMethods.module.css";

/* Simple line icons (24×24, stroke = currentColor). */
const I: Record<string, ReactNode> = {
  card: <><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19M6 15h4" /></>,
  tap: <><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a3.5 3.5 0 0 1 0 5M12.5 7.5a6.5 6.5 0 0 1 0 9" /></>,
  phone: <><rect x="6.5" y="2.5" width="11" height="19" rx="2.5" /><path d="M11 18h2" /></>,
  bank: <><path d="M3 10h18L12 4z" /><path d="M5.5 10v7M10 10v7M14 10v7M18.5 10v7M3 20h18" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>,
  bolt: <path d="M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z" />,
  qr: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="7" rx="1.5" /><rect x="3.5" y="13.5" width="7" height="7" rx="1.5" /><path d="M14 14h2.5v2.5H14zM18 18h2.5v2.5H18zM18 14h2.5M14 19.5h2" /></>,
  store: <><path d="M4 10v9.5h16V10" /><path d="M3 5h18l-1 5H4z" /><path d="M9.5 19.5v-5h5v5" /></>,
  wallet: <><rect x="3" y="5.5" width="18" height="14" rx="2.5" /><path d="M3 9.5h18M16 14.5h2" /></>,
  coins: <><ellipse cx="9" cy="9" rx="6" ry="3" /><path d="M3 9v4c0 1.7 2.7 3 6 3M15 12c3.3 0 6 1.3 6 3s-2.7 3-6 3-6-1.3-6-3 2.7-3 6-3z" /></>,
  hand: <><circle cx="16" cy="7" r="3" /><path d="M2.5 14.5h4l4.5 2h4a1.8 1.8 0 0 0 0-3.5H12M6.5 20.5l2-1.5h7l5-4" /></>,
  yen: <path d="M6.5 3.5 12 11l5.5-7.5M12 11v9.5M7.5 13h9M7.5 16.5h9" />,
  transfer: <><path d="m16 3.5 3.5 3.5-3.5 3.5M19.5 7H8" /><path d="m8 13.5-3.5 3.5L8 20.5M4.5 17H16" /></>,
  link: <><path d="M10 14a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1 1" /><path d="M14 10a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1-1" /></>,
  rupee: <path d="M6 4h12M6 8.5h12M9.5 4c5.5 0 5.5 9 0 9H6l8 7.5" />,
  euro: <path d="M17.5 6.5A7 7 0 1 0 17.5 17.5M4 10h10M4 14h10" />,
  receipt: <><rect x="4.5" y="3" width="15" height="18" rx="2.5" /><path d="M8 8h8M8 12h8M8 16h5" /></>,
};

type Method = { label: string; icon: keyof typeof I; color: string; dark?: boolean };

const rows: { items: Method[]; duration: string; direction: "normal" | "reverse" }[] = [
  {
    duration: "30s",
    direction: "normal", // scrolls left
    items: [
      { label: "All major cards", icon: "card", color: "#0052ff" },
      { label: "Tap to pay", icon: "tap", color: "#141414" },
      { label: "Mobile wallets", icon: "phone", color: "#00d64f" },
      { label: "ACH Debit", icon: "bank", color: "#ff6b1a" },
      { label: "SEPA Debit", icon: "globe", color: "#635bff" },
      { label: "Instant pay", icon: "bolt", color: "#ccff00", dark: true },
    ],
  },
  {
    duration: "31s",
    direction: "reverse", // scrolls right
    items: [
      { label: "QR pay", icon: "qr", color: "#2ee6c5", dark: true },
      { label: "Bank link", icon: "store", color: "#d97757" },
      { label: "Pay later", icon: "wallet", color: "#20808d" },
      { label: "Debit link", icon: "coins", color: "#0052ff" },
      { label: "Mobile money", icon: "phone", color: "#141414" },
      { label: "Installments", icon: "hand", color: "#00d64f" },
    ],
  },
  {
    duration: "26s",
    direction: "normal",
    items: [
      { label: "Boleto", icon: "receipt", color: "#ff6b1a" },
      { label: "Konbini", icon: "yen", color: "#635bff" },
      { label: "Bank transfer", icon: "transfer", color: "#ccff00", dark: true },
      { label: "Payment links", icon: "link", color: "#2ee6c5", dark: true },
      { label: "Local cards", icon: "rupee", color: "#d97757" },
      { label: "Online banking", icon: "euro", color: "#20808d" },
    ],
  },
];

function Pill({ m }: { m: Method }) {
  return (
    <li className={styles.pill}>
      <span className={styles.tile} style={{ backgroundColor: m.color, color: m.dark ? "#141414" : "#fff" }}>
        <svg viewBox="0 0 24 24" width={17} height={17} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          {I[m.icon]}
        </svg>
      </span>
      {m.label}
    </li>
  );
}

export default function PaymentMethods() {
  return (
    <section className="px-4 py-24">
      <div className="mx-auto max-w-[1136px]">
        {/* Label */}
        <p className="flex items-center gap-2 font-mono text-[12px] font-medium uppercase leading-[15.6px] tracking-[0.04em] text-[#707070] dark:text-muted">
          <span className="size-2 rounded-full bg-[#0066ff]" />
          128 payment methods
        </p>

        {/* Heading + paragraph */}
        <div className="mt-6 grid gap-6 md:grid-cols-2 md:items-end md:gap-12">
          <h2 className="max-w-[544px] text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-foreground sm:text-[56px] sm:leading-[58.8px]">
            Every way your customers like to pay.
          </h2>
          <p className="max-w-[544px] text-[18px] leading-[1.45] tracking-[-0.01em] text-[#707070] dark:text-muted sm:text-[20px] sm:leading-[29px]">
            Mir Web shows the right methods for each customer&rsquo;s country and currency, from cards and
            wallets to local bank debits. One integration, one ledger.
          </p>
        </div>
      </div>

      {/* Ticker rows (a bit wider than the text column, edges fade out) */}
      <div className={`mx-auto mt-14 max-w-[1200px] ${styles.rows}`}>
        {rows.map((row, r) => (
          <div
            key={r}
            className={styles.row}
            style={{ "--duration": row.duration, "--direction": row.direction } as CSSProperties}
          >
            {/* 3 copies so the loop never shows a gap */}
            {[0, 1, 2].map((copy) => (
              <ul key={copy} className={styles.track} aria-hidden={copy > 0}>
                {row.items.map((m) => (
                  <Pill key={m.label} m={m} />
                ))}
              </ul>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
