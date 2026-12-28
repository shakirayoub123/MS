import type { Metadata } from "next";
import AboutHero from "@/components/sections/about/AboutHero";
import Team from "@/components/sections/about/Team";

export const metadata: Metadata = {
  title: "About",
  description: "Mir Web Solutions is a digital studio working across websites, software, and AI.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <Team />
    </main>
  );
}
