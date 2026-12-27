export type NavItem = { label: string; href: string; children?: NavItem[] };

export type Service = {
  slug: string;
  title: string;
  excerpt: string;
  items: string[];
};
