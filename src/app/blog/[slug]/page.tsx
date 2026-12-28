import InView from "@/components/ui/InView";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Button from "@/components/ui/Button";
import BlogCard, { cardTheme } from "@/components/sections/blog/BlogCard";
import SectionHeader from "@/components/ui/SectionHeader";
import { getPost, posts } from "@/data/blog";
import { siteConfig } from "@/data/site";
import s from "./article.module.css";
import Page from "@/components/layout/Page";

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
    <Page className={s.page}>
      {/* header */}
      <header className="page-hero mx-auto max-w-[932px] !pb-0 text-center">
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
        <h1 className="heading-page mt-7">{post.title}</h1>
        <p className={`text-meta ${s.meta}`}>
          <span className="text-foreground">{siteConfig.name}</span>
          <Spark />
          <time>{post.dateLong}</time>
          <Spark />
          <span>{post.read}</span>
        </p>
      </header>

      {/* cover image */}
      <div className="mx-auto mt-10 max-w-[892px] px-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={post.image} alt="" className={s.cover} />
      </div>

      {/* article */}
      <article className="mx-auto mt-10 sm:mt-14 max-w-[var(--text-width)] px-[var(--gutter)]">
        <p className={s.lead}>{post.lead}</p>
        <hr className={s.rule} />
        {post.sections.map((sec, i) => (
          <section key={i}>
            {sec.heading && <h2 className="heading-sub mb-[18px] mt-10">{sec.heading}</h2>}
            {sec.paragraphs.map((para, j) => (
              <p key={j} className="text-article mb-[22px]">
                {para}
              </p>
            ))}
          </section>
        ))}
        <blockquote className={s.quote}>{post.quote}</blockquote>
      </article>

      {/* CTA */}
      <div className="mx-auto mt-[var(--section-y)] max-w-[var(--text-width)] px-[var(--gutter)]">
        <InView className={`reveal ${s.cta}`}>
          <span className={s.ctaSpark} aria-hidden>
            ✷
          </span>
          <h3 className="heading-sub mt-3.5 !text-white">Working on a website or app that needs to grow your business? We would love to help.</h3>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/portfolio" size="sm">
              Explore our work
            </Button>
            <Button href={siteConfig.bookingUrl} variant="soft" size="sm" icon={null}>
              Start a project
            </Button>
          </div>
        </InView>
      </div>

      {/* more posts */}
      <section className={`site-section ${cardTheme}`}>
        <div className="site-container">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={<span className="section-pill">Keep reading</span>}
            title="More notes from the studio."
          />
          <Link href="/blog" className={s.all}>
            All articles
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </div>
        <InView className="reveal-group section-content grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {more.map((p) => (
            <BlogCard key={p.slug} p={p} />
          ))}
        </InView>
        </div>
      </section>
    </Page>
  );
}
