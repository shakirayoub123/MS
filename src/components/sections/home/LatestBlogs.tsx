import InView from "@/components/ui/InView";
import s from "./LatestBlogs.module.css";
import Button from "@/components/ui/Button";
import SectionHeader from "@/components/ui/SectionHeader";
import BlogCard from "@/components/sections/blog/BlogCard";
import { posts } from "@/data/blog";

export default function LatestBlogs() {
  return (
    <section id="journal" aria-label="Journal" className={`site-section ${s.section}`}>
      <div className="site-container">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeader
            eyebrow={<span className="section-pill">Journal</span>}
            title="Ideas to help your business grow"
            description="Practical insights on websites, software, AI and search."
          />
          <span className="shrink-0">
            <Button href="/blog">Read all articles</Button>
          </span>
        </div>

        <InView className="reveal-group section-content grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} p={p} />
          ))}
        </InView>
      </div>
    </section>
  );
}
