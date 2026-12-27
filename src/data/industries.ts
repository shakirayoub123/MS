export type Industry = { slug: string; title: string };

// Two columns of four in the mega menu (left column first).
export const industries: Industry[] = [
  { slug: "real-estate", title: "Real Estate" },
  { slug: "healthcare", title: "Healthcare" },
  { slug: "hospitality", title: "Hospitality" },
  { slug: "legal-law", title: "Legal & Law" },
  { slug: "government-public-sector", title: "Government and Public Sector" },
  { slug: "education", title: "Education" },
  { slug: "fmcg-retail", title: "FMCG & Retail" },
  { slug: "fintech", title: "FinTech" },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
