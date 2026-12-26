import type { ReactNode } from "react";

/* Dummy client logos (mark + name). Replace with real client logos later. */
const logos: { name: string; svg: ReactNode }[] = [
  {
    name: "Upwise",
    svg: <path d="M7 4.5h12.5V17h-3.3v-6.8l-8.9 8.9-2.4-2.4 8.9-8.9H7z" />,
  },
  {
    name: "Crossway",
    svg: <path d="M10.9 2h2.2v7.4l1.4 1.5H22v2.2h-7.5l-1.4 1.5V22h-2.2v-7.4l-1.4-1.5H2v-2.2h7.5l1.4-1.5z" />,
  },
  {
    name: "Stackly",
    svg: (
      <>
        <rect x="3" y="3.5" width="13" height="4.5" rx="2.25" />
        <rect x="8" y="9.75" width="13" height="4.5" rx="2.25" opacity=".7" />
        <rect x="5" y="16" width="13" height="4.5" rx="2.25" opacity=".45" />
      </>
    ),
  },
  {
    name: "Hexacore",
    svg: (
      <>
        <path
          d="M12 2.8 20 7.4v9.2l-8 4.6-8-4.6V7.4z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="2.6" />
      </>
    ),
  },
  {
    name: "Brightly",
    svg: <path d="M12 2c.6 4.4 1.6 7 3.2 8.4 1.5 1.2 3.8 1.4 6.8 1.6-3 .2-5.3.4-6.8 1.6-1.6 1.4-2.6 4-3.2 8.4-.6-4.4-1.6-7-3.2-8.4C7.3 12.4 5 12.2 2 12c3-.2 5.3-.4 6.8-1.6C10.4 9 11.4 6.4 12 2z" />,
  },
  {
    name: "Switchr",
    svg: (
      <>
        <rect x="2" y="6" width="20" height="12" rx="6" opacity=".45" />
        <circle cx="8" cy="12" r="5" />
      </>
    ),
  },
  {
    name: "Summitly",
    svg: (
      <>
        <path d="m12 2.5 8.5 7.3-2.3 2.4L12 6.9l-6.2 5.3-2.3-2.4z" />
        <path d="m12 10.3 8.5 7.3-2.3 2.4L12 14.7l-6.2 5.3-2.3-2.4z" opacity=".6" />
      </>
    ),
  },
];

export default function ClientLogos() {
  return (
    <section className="px-4">
      <div className="mx-auto max-w-[1136px] border-t border-border pt-7">
        <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4">
          <p className="w-full text-center text-[14px] font-medium leading-[18.2px] tracking-[-0.01em] text-[#707070] dark:text-muted sm:w-auto">
            Trusted by 2,400+ teams
          </p>
          <ul
            className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[#adadad] dark:text-white/40"
            aria-label="Clients"
          >
            {logos.map((l) => (
              <li key={l.name} className="flex items-center gap-1.5">
                <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden>
                  {l.svg}
                </svg>
                <span className="text-[17px] font-semibold leading-none tracking-[-0.03em]">{l.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
