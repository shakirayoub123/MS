import Link from "next/link";
import s from "@/components/sections/home/LatestBlogs.module.css";
import type { BlogPost } from "@/data/blog";

/** Journal card (same as the home page). Must sit inside an element with `cardTheme` for its colours. */
export const cardTheme = s.section;

export default function BlogCard({ p }: { p: BlogPost }) {
  return (
    <Link href={`/blog/${p.slug}`} className={s.card}>
      <div className={s.media}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={p.image} alt="" className={s.img} />
        <span className={s.tag}>{p.tag}</span>
      </div>
      <div className="px-3 pt-4">
        <p className={`flex items-center gap-2 text-meta ${s.meta}`}>
          {p.date}
          <span className={s.spark} aria-hidden>✷</span>
          {p.read}
        </p>
        <h3 className="heading-card mt-2.5 max-w-[300px]">{p.title}</h3>
        <p className="text-body mt-2 max-w-[310px]">{p.excerpt}</p>
      </div>
    </Link>
  );
}
