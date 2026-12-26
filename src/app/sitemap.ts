import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { services } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/about", "/services", "/portfolio", "/blog", "/contact", "/privacy-policy", "/terms"];
  return [
    ...pages.map((p) => ({ url: `${siteConfig.url}${p}` })),
    ...services.map((s) => ({ url: `${siteConfig.url}/services/${s.slug}` })),
  ];
}
