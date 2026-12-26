import Link from "next/link";
import { siteConfig } from "@/data/site";
import GlowButton from "@/components/ui/GlowButton";
import AvatarStack from "@/components/ui/AvatarStack";
import { team } from "@/data/team";

export default function Hero() {
  return (
    <section className="px-4 pb-24 pt-14 sm:pt-[76px]">
      <div className="mx-auto flex max-w-[1180px] flex-col items-center text-center">
        {/* Badge */}
        <div className="flex items-center rounded-full border border-border bg-card py-[3px] pl-[3px] pr-4 shadow-[0_4px_14px_-8px_rgba(0,0,0,0.12)]">
          <AvatarStack people={team} />
          <span className="ml-3 hidden text-[15px] text-foreground sm:inline">Web design studio in Austin</span>
          <span className="mx-3 hidden h-4 w-px bg-border sm:block" />
          <span className="ml-3 flex items-center gap-2 text-[15px] text-foreground sm:ml-0">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-success opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-success" />
            </span>
            2 spots open in January
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-8 max-w-[880px] text-[44px] font-medium leading-[1.04] tracking-[-0.045em] text-foreground sm:text-[64px] lg:text-[80px] lg:leading-[82px]">
          We design websites that bring you <span className="text-foreground">clients</span>
        </h1>

        {/* Sub-heading */}
        <p className="mt-5 max-w-[590px] text-[17px] leading-[1.55] text-muted sm:text-[19px]">
          Framer websites for growing businesses. Most go live in five weeks,
          and you can edit every page yourself.
        </p>

        {/* CTAs */}
        <div className="relative mt-9 flex flex-col items-center gap-2.5 sm:flex-row">
          {/* Handwritten note (sizes/angles measured from the reference) */}
          <div
            aria-hidden
            className="pointer-events-none absolute right-[calc(100%+6px)] top-[20px] hidden items-start md:flex"
          >
            <p className="mt-[2px] w-[185px] -rotate-[5deg] text-right font-hand text-[18px] leading-[21.6px] text-accent-ink">
              free 20 minute call, no pitch
            </p>
            <svg
              viewBox="0 0 44 36"
              width={44}
              height={36}
              fill="none"
              className="ml-[2px] rotate-[5deg] text-accent-ink"
            >
              <path
                d="M2 28.5c5 .9 10.5.6 15-2.6 4.6-3.3 7.6-8.6 12.4-12.6 3.3-2.8 6.6-3.9 10.6-4.3"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <path
                d="M33.2 3.6 40.2 9l-6.4 5.6"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <GlowButton href={siteConfig.bookingUrl}>Book a free call</GlowButton>
          <Link
            href="/portfolio"
            className="flex h-[56px] items-center rounded-full border border-border bg-card px-8 text-base font-medium text-foreground transition-colors hover:bg-background"
          >
            See our work
          </Link>
        </div>
      </div>
    </section>
  );
}
