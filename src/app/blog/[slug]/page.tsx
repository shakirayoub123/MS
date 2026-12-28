import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import BlogCard, { cardTheme } from "@/components/sections/blog/BlogCard";
import { getPost, posts } from "@/data/blog";
import { siteConfig } from "@/data/site";
import s from "./article.module.css";

export async function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

const Spark = () => (
  <span className={s.spark} aria-hidden>
    ✷
  </span>
);

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className={s.page}>
      {/* header */}
      <header className="mx-auto max-w-[900px] px-4 pt-14 text-center sm:pt-20">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/blog" className={s.back}>
            Back to journal
            <span className={s.dots} aria-hidden>
              <i />
              <i />
              <i />
            </span>
          </Link>
          <span className={s.tag}>{post.tag}</span>
        </div>
        <h1 className={s.title}>{post.title}</h1>
        <p className={s.meta}>
          <span className="text-foreground">{siteConfig.name}</span>
          <Spark />
          <time>{post.dateLong}</time>
          <Spark />
          <span>{post.read}</span>
        </p>
      </header>

      {/* hero image on a tilted brand-gradient backing */}
      <div className="mx-auto mt-12 max-w-[1330px] px-4 sm:px-8">
        <div className={s.hero}>
          <span className={s.heroBack} aria-hidden />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={post.image} alt="" className={s.heroImg} />
        </div>
      </div>

      {/* article */}
      <article className="mx-auto mt-24 max-w-[740px] px-4">
        <p className={s.lead}>{post.lead}</p>
        <hr className={s.rule} />
        {post.sections.map((sec, i) => (
          <section key={i}>
            {sec.heading && <h2 className={s.h2}>{sec.heading}</h2>}
            {sec.paragraphs.map((para, j) => (
              <p key={j} className={s.p}>
                {para}
              </p>
            ))}
          </section>
        ))}
        <blockquote className={s.quote}>{post.quote}</blockquote>
      </article>

      {/* CTA */}
      <div className="mx-auto mt-24 max-w-[688px] px-4">
        <div className={s.cta}>
          <span className={s.ctaSpark} aria-hidden>
            ✷
          </span>
          <h3 className={s.ctaTitle}>Working on a website or app that needs to grow your business? We would love to help.</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/portfolio" size="sm">
              Explore our work
            </Button>
            <Button href={siteConfig.bookingUrl} variant="soft" size="sm" icon={null}>
              Start a project
            </Button>
          </div>
        </div>
      </div>

      {/* more posts */}
      <section className={`mx-auto mt-28 max-w-[1312px] px-4 pb-28 ${cardTheme}`}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className={s.keep}>Keep reading</span>
            <h2 className={s.moreTitle}>More notes from the studio.</h2>
          </div>
          <Link href="/blog" className={s.all}>
            All articles
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <BlogCard key={p.slug} p={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
