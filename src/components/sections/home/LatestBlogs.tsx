import Link from "next/link";
import s from "./LatestBlogs.module.css";

// Placeholder posts — link these to real articles under /blog/[slug].
const posts = [
  {
    slug: "a-brand-is-more-than-a-first-impression",
    tag: "Brand Strategy",
    date: "Oct 2, 2026",
    read: "5 min read",
    title: "A Brand Is More Than a First Impression",
    excerpt: "Why consistency and clarity matter long after launch.",
    image: "/images/blog/brand.jpg",
  },
  {
    slug: "designing-websites-that-feel-effortless",
    tag: "Digital",
    date: "Sep 18, 2026",
    read: "6 min read",
    title: "Designing Websites That Feel Effortless",
    excerpt: "A few principles for making complex journeys feel simple.",
    image: "/images/blog/digital.jpg",
  },
  {
    slug: "the-value-of-a-clear-creative-direction",
    tag: "Design",
    date: "Aug 27, 2026",
    read: "4 min read",
    title: "The Value of a Clear Creative Direction",
    excerpt: "How a strong idea helps every decision move forward.",
    image: "/images/blog/design.jpg",
  },
];

export default function LatestBlogs() {
  return (
    <section id="journal" aria-label="Journal" className={`px-4 py-24 ${s.section}`}>
      <div className="mx-auto max-w-[1200px]">
        <span className={`inline-flex h-[38px] w-[220px] items-center px-[18px] text-[16px] font-medium tracking-[-0.015em] ${s.pill}`}>
          Journal
        </span>

        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h2 className="max-w-[760px] text-[28px] leading-[1.1] tracking-[-0.035em] text-foreground sm:text-[36px] sm:leading-[39.6px]">
            Notes on design, brand building, and the details that make digital experiences feel considered.
          </h2>
          <Link
            href="/blog"
            className={`inline-flex shrink-0 items-center gap-3 py-[17px] pl-[26px] pr-6 text-[16px] font-medium leading-4 tracking-[-0.015em] ${s.pill} ${s.btn}`}
          >
            Read the journal
            <span className={`flex gap-1 ${s.dots}`} aria-hidden>
              <span style={{ background: "#f25c2a" }} />
              <span style={{ background: "#f5916b" }} />
              <span style={{ background: "#f9c3ad" }} />
            </span>
          </Link>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Link key={p.slug} href={`/blog/${p.slug}`} className={s.card}>
              <div className={s.media}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt="" className={s.img} />
                <span className={s.tag}>{p.tag}</span>
              </div>
              <div className="px-3 pt-4">
                <p className={`flex items-center gap-2 text-[14px] leading-[20.3px] ${s.meta}`}>
                  {p.date}
                  <span className={s.spark} aria-hidden>✷</span>
                  {p.read}
                </p>
                <h3 className="mt-2.5 max-w-[270px] text-[26px] leading-[29.9px] tracking-[-0.03em] text-foreground">{p.title}</h3>
                <p className={`mt-2.5 max-w-[300px] text-[16px] leading-[24.8px] tracking-[-0.008em] ${s.meta}`}>{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
