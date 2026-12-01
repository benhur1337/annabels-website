import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getFormatter, getTranslations } from "next-intl/server";
import { blogMedia } from "@/lib/blog-media";
import { getPublishedPost } from "@/lib/blog";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) return {};

  return {
    title: `${post.title} | Annabel's Early Years`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: post.publishedAt ?? undefined,
      modifiedTime: post.updatedAt,
    },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPost(slug);

  if (!post) notFound();
  const media = blogMedia(post);

  const t = await getTranslations("BlogPage");
  const format = await getFormatter();

  return (
    <main>
      <article>
        <section
        className="page-head leafy leaf-canopy-tr"
        aria-labelledby="post-title"
      >
          <div className="wrap post-head">
            <Link className="post-back" href="/blog">
              {t("head.eyebrow")}
            </Link>
            <h1 id="post-title">{post.title}</h1>
            <p className="post-meta">
              {post.category && (
                <span className="post-category">{post.category}</span>
              )}
              <span className="post-dates">
                {post.publishedAt && (
                  <time dateTime={post.publishedAt}>
                    {format.dateTime(new Date(post.publishedAt), {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                )}
                <span>{t("readingTime", { minutes: post.readingMinutes })}</span>
              </span>
            </p>
          </div>
        </section>

        {media.coverImage && (
          <div className="wrap">
            <div className="photo-frame post-hero-media">
              <ProtectedPhoto
                src={media.coverImage}
                alt={post.coverAlt}
                fill
                sizes="(max-width: 960px) 92vw, 1100px"
                priority
              />
            </div>
          </div>
        )}

        <section className="section">
          <div className="wrap">
            {/* Tiptap output, authored in the admin editor. */}
            <div
              className="post-body"
              dangerouslySetInnerHTML={{ __html: media.content }}
            />
          </div>
        </section>
      </article>

      <section className="cta-section" aria-labelledby="post-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="post-cta-title">{t.rich("cta.title", { em })}</h2>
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
