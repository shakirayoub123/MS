import Hero from "@/components/sections/home/Hero";
import ClientLogos from "@/components/sections/home/ClientLogos";
import ServicesGrid from "@/components/sections/home/ServicesGrid";
import Testimonials from "@/components/sections/home/Testimonials";
import ClientReels from "@/components/sections/home/ClientReels";
import ToolsMarquee from "@/components/sections/home/ToolsMarquee";
import FAQ from "@/components/sections/home/FAQ";
import LatestBlogs from "@/components/sections/home/LatestBlogs";
import CTABanner from "@/components/sections/home/CTABanner";
import Page from "@/components/layout/Page";

export default function Home() {
  return (
    <Page>
      <Hero />
      <ClientLogos />
      <ServicesGrid />
      <Testimonials />
      <ClientReels />
      <ToolsMarquee />
      <LatestBlogs />
      <FAQ />
      <CTABanner />
    </Page>
  );
}
