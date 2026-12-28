import PageHero from "@/components/sections/PageHero";
import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";
import Page from "@/components/layout/Page";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return (
    <Page>
      <PageHero title={industry.title} />
    </Page>
  );
}
