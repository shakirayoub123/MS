import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Websites & E-commerce",
    excerpt: "Fast, conversion-focused websites and online stores built to grow your sales.",
    items: [
      "Business Website Development",
      "Custom Website Design",
      "Landing Page Design",
      "E-commerce Website Development",
      "Website Redesign",
      "Website Maintenance & Support",
    ],
  },
  {
    slug: "custom-software",
    title: "Custom Software & Business Systems",
    excerpt: "CRMs, client portals, dashboards and SaaS built around how your business works.",
    items: [
      "Custom Software Development",
      "CRM Development",
      "Client Portals",
      "Business Management Systems",
      "Custom Dashboards",
      "SaaS Product Development",
    ],
  },
  {
    slug: "ai-automation",
    title: "AI & Automation",
    excerpt: "AI chatbots and automated workflows that connect your tools and save hours.",
    items: [
      "AI Chatbot Development",
      "AI-Powered Business Solutions",
      "Workflow Automation",
      "Business Process Automation",
      "API Integrations",
      "Third-Party Software Integrations",
    ],
  },
  {
    slug: "seo-aeo-geo",
    title: "SEO, AEO & GEO",
    excerpt: "Rank on Google and in AI answers, then turn that visibility into qualified leads.",
    items: [
      "Search Engine Optimization (SEO)",
      "Answer Engine Optimization (AEO)",
      "Generative Engine Optimization (GEO)",
      "Technical SEO",
      "Local SEO",
      "Lead Generation",
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
