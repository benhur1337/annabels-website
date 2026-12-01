import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("HistoryPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/history" },
  };
}

export default function HistoryPage() {
  const t = useTranslations("HistoryPage");
  const milestones = t.raw("timeline.items") as {
    when: string;
    title: string;
    copy: string;
  }[];

  return (
    <main>
      <section
        className="page-head history-head leafy leaf-palm-br"
        aria-labelledby="history-title"
      >
        <div className="wrap history-head-grid">
          <p className="history-year" aria-hidden="true">
            2002
          </p>
          <div>
            <p className="eyebrow">{t("head.eyebrow")}</p>
            <h1 id="history-title">{t.rich("head.title", { em })}</h1>
            <p className="lede">{t("head.lede")}</p>
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-canopy-tl"
        aria-labelledby="founder-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("founder.eyebrow")}</p>
            <h2 id="founder-title">{t.rich("founder.title", { em })}</h2>
            <figure className="founder-quote">
              <blockquote>
                <p>{t("founder.quote1")}</p>
                <p>{t("founder.quote2")}</p>
              </blockquote>
              <figcaption>{t("founder.caption")}</figcaption>
            </figure>
          </div>
          <div className="arch-frame split-media-first">
            <ProtectedPhoto
              src={siteImages.gardenMovement}
              alt={t("founder.imageAlt")}
              width={960}
              height={1280}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("founder.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-monstera-bl"
        aria-labelledby="timeline-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("timeline.eyebrow")}</p>
            <h2 id="timeline-title">{t.rich("timeline.title", { em })}</h2>
          </div>
          <ol className="timeline">
            {milestones.map((milestone) => (
              <li className="timeline-item" key={milestone.title}>
                <p className="timeline-when">{milestone.when}</p>
                <div>
                  <h3>{milestone.title}</h3>
                  <p>{milestone.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="section leafy leaf-fern-tr"
        aria-labelledby="constant-title"
      >
        <div className="wrap">
          <div className="split-copy history-constant">
            <p className="eyebrow">{t("constant.eyebrow")}</p>
            <h2 id="constant-title">{t.rich("constant.title", { em })}</h2>
            <p className="body-copy">{t("constant.body1")}</p>
            <p className="body-copy">{t("constant.body2")}</p>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="history-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="history-cta-title">{t.rich("cta.title", { em })}</h2>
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
