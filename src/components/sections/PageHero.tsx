import type { ReactNode } from "react";

/** Standard top block for a page: main headline + optional intro. Styles live in common.css. */
export default function PageHero({ title, description, children }: { title: ReactNode; description?: ReactNode; children?: ReactNode }) {
  return (
    <section className="page-hero">
      <div className="site-container flex flex-col items-center text-center">
        <h1 className="heading-page max-w-[880px]">{title}</h1>
        {description != null && <p className="text-intro mt-5 max-w-[600px]">{description}</p>}
        {children}
      </div>
    </section>
  );
}
