import Link from "next/link";
import s from "./LatestBlogs.module.css";
import Button from "@/components/ui/Button";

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

        <div className="mt-3 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="heading-section max-w-[860px]">Ideas to help your business grow</h2>
            <p className="text-lead mt-4 max-w-[640px]">Practical insights on websites, software, AI and search.</p>
          </div>
          <span className="shrink-0">
            <Button href="/blog">Read all articles</Button>
          </span>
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
                <h3 className="mt-2.5 max-w-[260px] text-[26px] font-normal leading-[30px] tracking-[-0.03em] text-foreground">{p.title}</h3>
                <p className="mt-2.5 max-w-[310px] text-[16px] leading-[24.8px] tracking-[-0.008em] text-muted">{p.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
