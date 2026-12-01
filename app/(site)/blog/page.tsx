import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { getPublishedPosts, type BlogPost } from "@/lib/blog";
import { blogMedia } from "@/lib/blog-media";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("BlogPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/blog" },
  };
}

export default async function BlogPage() {
  const t = await getTranslations("BlogPage");
  const format = await getFormatter();

  const posts = await getPublishedPosts();
  const [featured, ...rest] = posts;

  const formatDate = (date: string) =>
    format.dateTime(new Date(date), {
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const meta = (post: BlogPost) => (
    <p className="post-meta">
      {post.category && <span className="post-category">{post.category}</span>}
      <span className="post-dates">
        {post.publishedAt && (
          <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
        )}
        <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
      </span>
    </p>
  );

  return (
    <main>
      <section
        className="page-head leafy leaf-canopy-tr"
        aria-labelledby="blog-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="blog-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>

      {posts.length === 0 ? (
        <section className="section">
          <div className="wrap">
            <div className="blog-empty">
              <p className="eyebrow centered">{t("empty.eyebrow")}</p>
              <h2>{t("empty.title")}</h2>
              <p>{t("empty.body")}</p>
              <Link className="text-link" href="/contact">
                {t("empty.link")}
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      ) : (
        <>
          <section
          className="section leafy leaf-cluster-bl"
          aria-labelledby="featured-title"
        >
            <div className="wrap">
              <p className="eyebrow">{t("featured.eyebrow")}</p>
              <article className="post-feature">
                <div className="arch-frame post-feature-media">
                  <ProtectedPhoto
                    src={blogMedia(featured).coverImage ?? siteImages.hero}
                    alt={featured.coverAlt}
                    fill
                    sizes="(max-width: 960px) 92vw, 46vw"
                    priority
                  />
                </div>
                <div className="post-feature-body">
                  {meta(featured)}
                  <h2 id="featured-title">
                    <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                  </h2>
                  <p className="body-copy">{featured.excerpt}</p>
                  <span className="text-link" aria-hidden="true">
                    {t("readStory")}
                    <ArrowRight />
                  </span>
                </div>
              </article>
            </div>
          </section>

          {rest.length > 0 && (
            <section
              className="section section-wash leafy leaf-monstera-bl"
              aria-labelledby="all-posts-title"
            >
              <div className="wrap">
                <div className="section-head">
                  <p className="eyebrow">{t("all.eyebrow")}</p>
                  <h2 id="all-posts-title">{t.rich("all.title", { em })}</h2>
                </div>
                <div className="post-grid">
                  {rest.map((post) => (
                    <article className="post-card" key={post.slug}>
                      <div className="photo-frame post-card-media">
                        <ProtectedPhoto
                          src={blogMedia(post).coverImage ?? siteImages.hero}
                          alt={post.coverAlt}
                          fill
                          sizes="(max-width: 640px) 92vw, (max-width: 1080px) 46vw, 30vw"
                        />
                      </div>
                      {meta(post)}
                      <h3>
                        <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                      </h3>
                      <p>{post.excerpt}</p>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}

      <section className="cta-section" aria-labelledby="blog-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="blog-cta-title">{t.rich("cta.title", { em })}</h2>
          <p>{t("cta.body")}</p>
          <Link className="btn btn-paper" href="/book-a-tour">
            {t("cta.button")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
