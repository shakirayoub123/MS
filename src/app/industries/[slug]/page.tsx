import { notFound } from "next/navigation";
import { industries, getIndustry } from "@/data/industries";

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();
  return <main className="mx-auto max-w-7xl px-4 py-16">{industry.title}</main>;
}
