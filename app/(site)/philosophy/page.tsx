import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("PhilosophyPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/philosophy" },
  };
}

export default function PhilosophyPage() {
  const t = useTranslations("PhilosophyPage");
  const principles = t.raw("principles.items") as {
    note: string;
    title: string;
    copy: string;
  }[];
  const fieldNotes = t.raw("fieldNotes.items") as {
    quote: string;
    caption: string;
  }[];

  return (
    <main>
      <section
        className="page-head leafy leaf-palm-br"
        aria-labelledby="philosophy-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <figure className="child-quote quote-hero">
            <blockquote id="philosophy-title">{t("head.quote")}</blockquote>
            <figcaption>{t("head.quoteCaption")}</figcaption>
          </figure>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>

      <section
        className="section leafy leaf-canopy-tl"
        aria-labelledby="traditions-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("traditions.eyebrow")}</p>
            <h2 id="traditions-title">{t.rich("traditions.title", { em })}</h2>
            <p className="body-copy">{t("traditions.body1")}</p>
            <p className="body-copy">{t("traditions.body2")}</p>
          </div>
          <div className="arch-frame split-media-first">
            <ProtectedPhoto
              src={siteImages.shadowPlay}
              alt={t("traditions.imageAlt")}
              width={2400}
              height={1800}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("traditions.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-monstera-bl"
        aria-labelledby="principles-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("principles.eyebrow")}</p>
            <h2 id="principles-title">{t.rich("principles.title", { em })}</h2>
          </div>
          <div className="pillar-grid">
            {principles.map((principle) => (
              <article className="pillar" key={principle.title}>
                <span className="pillar-note">{principle.note}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-fern-tr"
        aria-labelledby="fieldnotes-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("fieldNotes.eyebrow")}</p>
            <h2 id="fieldnotes-title">{t.rich("fieldNotes.title", { em })}</h2>
            <p className="body-copy">{t("fieldNotes.body")}</p>
          </div>
          <div className="fieldnote-grid">
            {fieldNotes.map((note) => (
              <figure className="fieldnote" key={note.quote}>
                <blockquote>{note.quote}</blockquote>
                <figcaption>{note.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="philosophy-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="philosophy-cta-title">{t.rich("cta.title", { em })}</h2>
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
