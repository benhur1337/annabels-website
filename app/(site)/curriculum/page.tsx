import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

type Item = { title: string; copy: string };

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
  const tiers = ["prime", "specific"] as const;
  const characteristics = t.raw("learning.items") as Item[];
  const reggio = t.raw("reggio.items") as Item[];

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
        </div>
      </section>

      <section
        className="section leafy leaf-canopy-tr"
        aria-labelledby="areas-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("areas.eyebrow")}</p>
            <h2 id="areas-title">{t.rich("areas.title", { em })}</h2>
            <p className="body-copy">{t("areas.body")}</p>
          </div>
          {tiers.map((tier) => (
            <div className={`area-tier area-tier-${tier}`} key={tier}>
              <div className="area-tier-label">
                <h3>{t(`areas.${tier}.label`)}</h3>
                <p>{t(`areas.${tier}.summary`)}</p>
              </div>
              <ul className="area-list">
                {(t.raw(`areas.${tier}.items`) as Item[]).map((area) => (
                  <li key={area.title}>
                    <h4>{area.title}</h4>
                    <p>{area.copy}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-monstera-bl"
        aria-labelledby="learning-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("learning.eyebrow")}</p>
            <h2 id="learning-title">{t.rich("learning.title", { em })}</h2>
            <p className="body-copy">{t("learning.body")}</p>
            <dl className="plain-list">
              {characteristics.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="arch-frame">
            <ProtectedPhoto
              src={siteImages.sensoryPainting}
              alt={t("learning.imageAlt")}
              width={1507}
              height={1600}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-fern-tr"
        aria-labelledby="reggio-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("reggio.eyebrow")}</p>
            <h2 id="reggio-title">{t.rich("reggio.title", { em })}</h2>
            <p className="body-copy">{t("reggio.body")}</p>
            <dl className="plain-list">
              {reggio.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.copy}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="arch-frame split-media-first">
            <ProtectedPhoto
              src={siteImages.projectedLightLearning}
              alt={t("reggio.imageAlt")}
              width={1280}
              height={852}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("reggio.imageCaption")}</p>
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
