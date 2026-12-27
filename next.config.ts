import type { NextConfig } from "next";

// Keep old WordPress URLs working (SEO) by redirecting them to the new routes.
const legacy: Record<string, string> = {
  "/website-design": "/services/website-development",
  "/app-development": "/services/custom-software",
  "/application-development": "/services/custom-software",
  "/search-engine-optimization": "/services/seo-aeo-geo",
  "/linkedin-lead-generation": "/services/seo-aeo-geo",
  "/socialmediamanagement": "/services",
  "/google-ads-management": "/services",
  "/portfolios": "/portfolio",
  "/works": "/portfolio",
  "/blogs": "/blog",
};

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return Object.entries(legacy).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
