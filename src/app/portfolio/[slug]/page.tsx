import PageHero from "@/components/sections/PageHero";
import { Suspense } from "react";
import Page from "@/components/layout/Page";

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // TODO: load content for this slug
  return <PageHero title={slug} />;
}

export default function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Page>
      <Suspense fallback={null}>
        <Detail params={params} />
      </Suspense>
    </Page>
  );
}
