import Link from "next/link";

export default function Logo() {
  return (
    <Link href="/" aria-label="Mir Web Solutions home" className="flex shrink-0 items-center gap-2.5">
      {/* Navy tile matching the GlowButton theme */}
      <span
        className="relative grid size-[26px] place-items-center overflow-hidden rounded-[7px] shadow-[0_2px_8px_-3px_rgba(20,30,200,0.6)]"
        style={{
          background:
            "radial-gradient(120% 120% at 0% 0%, #2a2fe0 0%, #0a0f9a 35%, #000164 60%, #04052a 100%)",
        }}
      >
        {/* light rim on the top-left, like the button */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            boxShadow:
              "inset 1px 1px 0 rgba(200,205,255,0.85), inset -1px -1px 0 rgba(255,255,255,0.08)",
          }}
        />
        <svg viewBox="0 0 16 16" width={13} height={13} className="relative text-white" aria-hidden>
          <path
            d="M2.5 12.5V3.5l5.5 5.5 5.5-5.5v9"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="text-[22px] font-semibold leading-none tracking-[-0.03em]">Mir Web</span>
    </Link>
  );
}
