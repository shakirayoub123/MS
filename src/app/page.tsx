import Hero from "@/components/sections/home/Hero";
import PainPoints from "@/components/sections/home/PainPoints";
import AboutIntro from "@/components/sections/home/AboutIntro";
import PaymentMethods from "@/components/sections/home/PaymentMethods";
import ServicesGrid from "@/components/sections/home/ServicesGrid";
import PortfolioShowcase from "@/components/sections/home/PortfolioShowcase";
import WhyChooseUs from "@/components/sections/home/WhyChooseUs";
import Testimonials from "@/components/sections/home/Testimonials";
import ClientReels from "@/components/sections/home/ClientReels";
import WrittenReviews from "@/components/sections/home/WrittenReviews";
import ToolsMarquee from "@/components/sections/home/ToolsMarquee";
import PricingPlans from "@/components/sections/home/PricingPlans";
import FAQ from "@/components/sections/home/FAQ";
import LatestBlogs from "@/components/sections/home/LatestBlogs";
import CTABanner from "@/components/sections/home/CTABanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <PaymentMethods />
      <ServicesGrid />
      <Testimonials />
      <ClientReels />
      <WrittenReviews />
      <ToolsMarquee />
      <LatestBlogs />
      <CTABanner />
      <PainPoints />
      <AboutIntro />
      <PortfolioShowcase />
      <WhyChooseUs />
      <PricingPlans />
      <FAQ />
    </main>
  );
}
