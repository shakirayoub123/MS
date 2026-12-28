import s from "./LatestBlogs.module.css";
import Button from "@/components/ui/Button";
import BlogCard from "@/components/sections/blog/BlogCard";
import { posts } from "@/data/blog";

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
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
