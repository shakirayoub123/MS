export type NavItem = { label: string; href: string; children?: NavItem[] };

export type Service = {
  slug: string;
  title: string;
  category: "development" | "marketing";
  excerpt?: string;
};
