import PageHero from "@/components/sections/PageHero";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <main>
      <PageHero title={service.title} />
    </main>
  );
}
