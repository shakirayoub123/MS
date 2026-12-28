import InView from "@/components/ui/InView";
import { siteConfig } from "@/data/site";
import Button from "@/components/ui/Button";

export default function CTABanner() {
  return (
    <section id="contact-cta" aria-label="Let's collaborate" className="site-section">
      <InView style={{
          // brand navy (same family as the logo + glow button)
          background:
            "radial-gradient(80% 120% at 0% 0%, rgba(38,36,250,0.35) 0%, transparent 55%), linear-gradient(120deg, #020364 0%, #010046 45%, #04052a 100%)",
        }}
        className="reveal site-container relative overflow-hidden rounded-[28px] px-8 py-14 text-white sm:px-16 sm:py-[66px] md:min-h-[285px]">
        {/* decorative rings */}
        <span aria-hidden className="pointer-events-none absolute -right-[60px] -top-[130px] size-[260px] rounded-full border border-white/25" />
        <span aria-hidden className="pointer-events-none absolute -bottom-[260px] -right-[140px] size-[520px] rounded-full border border-white/20" />

        <div className="relative grid gap-10 md:grid-cols-[1fr_380px] md:items-start md:gap-16">
          <div className="section-head md:pt-2.5">
            <p className="font-mono text-[12px] uppercase tracking-[0.12em] text-white/90">Let’s collaborate</p>
            <h2 className="heading-section !text-white">
              Have a good idea?
              <br />
              Let’s make it real.
            </h2>
          </div>

          <div className="md:pt-0">
            <p className="text-lead !text-white/90">
              Tell me what you’re building, what you want to improve, or where you’re feeling stuck. I’ll help you find a
              clear next step.
            </p>
            <Button href={siteConfig.bookingUrl} className="mt-8 [--btn-ring:1px]">
              Start a Conversation
            </Button>
          </div>
        </div>
      </InView>
    </section>
  );
}
