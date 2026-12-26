import type { NextConfig } from "next";

// Keep old WordPress URLs working (SEO) by redirecting them to the new routes.
const legacy: Record<string, string> = {
  "/website-design": "/services/website-design",
  "/app-development": "/services/app-development",
  "/application-development": "/services/app-development",
  "/search-engine-optimization": "/services/search-engine-optimization",
  "/socialmediamanagement": "/services/social-media-management",
  "/linkedin-lead-generation": "/services/linkedin-lead-generation",
  "/google-ads-management": "/services/google-ads-management",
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
