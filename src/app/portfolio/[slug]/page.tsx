import { Suspense } from "react";

async function Detail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  // TODO: load content for this slug
  return <>{slug}</>;
}

export default function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-16">
      <Suspense fallback={null}>
        <Detail params={params} />
      </Suspense>
    </main>
  );
}
