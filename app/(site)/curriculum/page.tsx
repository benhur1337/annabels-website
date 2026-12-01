import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("CurriculumPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/curriculum" },
  };
}

export default function CurriculumPage() {
  const t = useTranslations("CurriculumPage");
  const paragraphs = (key: string) =>
    (t.raw(key) as string[]).map((text) => (
      <p className="body-copy" key={text}>
        {text}
      </p>
    ));
  const areas = t.raw("academic.items") as { title: string; copy: string }[];

  return (
    <main>
      <section
        className="page-head leafy leaf-palm-br"
        aria-labelledby="curriculum-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="curriculum-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
          {paragraphs("head.body")}
        </div>
      </section>

      <section
        className="section leafy leaf-canopy-tl"
        aria-labelledby="nature-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("nature.eyebrow")}</p>
            <h2 id="nature-title">{t.rich("nature.title", { em })}</h2>
            {paragraphs("nature.body")}
            <p className="pull-line">{t("nature.pull")}</p>
          </div>
          <div className="arch-frame split-media-first">
            <ProtectedPhoto
              src={siteImages.outdoorKitchen}
              alt={t("nature.imageAlt")}
              width={1066}
              height={1600}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("nature.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-monstera-r"
        aria-labelledby="play-title"
      >
        <div className="wrap split">
          <div className="arch-frame">
            <ProtectedPhoto
              src={siteImages.sensoryPainting}
              alt={t("play.imageAlt")}
              width={1507}
              height={1600}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
          </div>
          <div className="split-copy">
            <p className="eyebrow">{t("play.eyebrow")}</p>
            <h2 id="play-title">{t.rich("play.title", { em })}</h2>
            {paragraphs("play.body")}
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-fern-tr"
        aria-labelledby="academic-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("academic.eyebrow")}</p>
            <h2 id="academic-title">{t.rich("academic.title", { em })}</h2>
            {paragraphs("academic.body")}
          </div>
          <ul className="area-list">
            {areas.map((area) => (
              <li key={area.title}>
                <h3>{area.title}</h3>
                <p>{area.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-monstera-bl"
        aria-labelledby="teaching-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("teaching.eyebrow")}</p>
            <h2 id="teaching-title">{t.rich("teaching.title", { em })}</h2>
            {paragraphs("teaching.body")}
          </div>
          <div className="arch-frame split-media-first">
            <ProtectedPhoto
              src={siteImages.guidedSandPlay}
              alt={t("teaching.imageAlt")}
              width={1600}
              height={1066}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("teaching.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-canopy-tr"
        aria-labelledby="future-title"
      >
        <div className="wrap">
          <div className="split-copy copy-narrow">
            <p className="eyebrow">{t("future.eyebrow")}</p>
            <h2 id="future-title">{t.rich("future.title", { em })}</h2>
            {paragraphs("future.body")}
            <p className="pull-line">{t("future.pull")}</p>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="curriculum-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="curriculum-cta-title">{t.rich("cta.title", { em })}</h2>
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
