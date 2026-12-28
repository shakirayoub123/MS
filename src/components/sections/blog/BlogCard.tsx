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
        <p className={`flex items-center gap-2 text-[14px] leading-[20.3px] ${s.meta}`}>
          {p.date}
          <span className={s.spark} aria-hidden>✷</span>
          {p.read}
        </p>
        <h3 className="mt-2.5 max-w-[260px] text-[26px] font-normal leading-[30px] tracking-[-0.03em] text-foreground">{p.title}</h3>
        <p className="mt-2.5 max-w-[310px] text-[16px] leading-[24.8px] tracking-[-0.008em] text-muted">{p.excerpt}</p>
      </div>
    </Link>
  );
}
