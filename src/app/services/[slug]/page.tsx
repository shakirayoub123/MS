import PageHero from "@/components/sections/PageHero";
import { notFound } from "next/navigation";
import { services, getService } from "@/data/services";
import Page from "@/components/layout/Page";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  return (
    <Page>
      <PageHero title={service.title} />
    </Page>
  );
}
