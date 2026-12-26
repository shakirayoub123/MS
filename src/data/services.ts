import type { Service } from "@/types";

export const services: Service[] = [
  { slug: "website-design", title: "Website Design", category: "development" },
  { slug: "app-development", title: "App Development", category: "development" },
  { slug: "search-engine-optimization", title: "Search Engine Optimization", category: "marketing" },
  { slug: "social-media-management", title: "Social Media Management", category: "marketing" },
  { slug: "linkedin-lead-generation", title: "LinkedIn Lead Generation", category: "marketing" },
  { slug: "google-ads-management", title: "Google Ads Management", category: "marketing" },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
