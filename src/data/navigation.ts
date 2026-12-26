import { services } from "./services";
import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Work", href: "/portfolio" },
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
];

/** Columns shown in the "Pages" dropdown. */
export const pagesMenu: { title: string; links: NavItem[] }[] = [
  {
    title: "Services",
    links: services.map((s) => ({ label: s.title, href: `/services/${s.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Our work", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
      { label: "FAQ", href: "/#faq" },
      { label: "Privacy policy", href: "/privacy-policy" },
    ],
  },
];
