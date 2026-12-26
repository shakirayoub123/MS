import Hero from "@/components/sections/home/Hero";
import PainPoints from "@/components/sections/home/PainPoints";
import AboutIntro from "@/components/sections/home/AboutIntro";
import ClientLogos from "@/components/sections/home/ClientLogos";
import ServicesGrid from "@/components/sections/home/ServicesGrid";
import PortfolioShowcase from "@/components/sections/home/PortfolioShowcase";
import WhyChooseUs from "@/components/sections/home/WhyChooseUs";
import Testimonials from "@/components/sections/home/Testimonials";
import PricingPlans from "@/components/sections/home/PricingPlans";
import FAQ from "@/components/sections/home/FAQ";
import LatestBlogs from "@/components/sections/home/LatestBlogs";
import CTABanner from "@/components/sections/home/CTABanner";

export default function Home() {
  return (
    <main>
      <Hero />
      <PainPoints />
      <AboutIntro />
      <ClientLogos />
      <ServicesGrid />
      <PortfolioShowcase />
      <WhyChooseUs />
      <Testimonials />
      <PricingPlans />
      <FAQ />
      <LatestBlogs />
      <CTABanner />
    </main>
  );
}
