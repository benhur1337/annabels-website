import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("AccreditationPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/accreditation" },
  };
}

export default function AccreditationPage() {
  const t = useTranslations("AccreditationPage");
  const standards = t.raw("standards.items") as string[];
  const accreditations = t.raw("memberships.items") as {
    name: string;
    description: string;
  }[];

  return (
    <main>
      <section
        className="page-head leafy leaf-fern-tr"
        aria-labelledby="accreditation-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="accreditation-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>

      <section
        className="section leafy leaf-monstera-bl"
        aria-labelledby="award-title"
      >
        <div className="wrap split">
          <div className="quality-counts-logo">
            <div
              className="quality-counts-mark"
              role="img"
              aria-label="NDNA Quality Counts Platinum Award"
            />
            <span aria-hidden="true">Quality Counts</span>
          </div>
          <div className="split-copy">
            <p className="eyebrow">{t("award.eyebrow")}</p>
            <h2 id="award-title">{t.rich("award.title", { em })}</h2>
            <p className="body-copy">{t("award.body1")}</p>
            <p className="body-copy">{t("award.body2")}</p>
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-grass-br"
        aria-labelledby="standards-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("standards.eyebrow")}</p>
            <h2 id="standards-title">{t.rich("standards.title", { em })}</h2>
          </div>
          <div className="standard-list">
            {standards.map((standard) => (
              <div key={standard}>
                <CheckCircle2 aria-hidden="true" />
                <span>{standard}</span>
              </div>
            ))}
          </div>
          <div className="assurance-note">
            <ShieldCheck aria-hidden="true" />
            <p>{t("standards.assurance")}</p>
          </div>
        </div>
      </section>

      <section
        className="section leafy leaf-cluster-bl"
        aria-labelledby="memberships-title"
      >
        <div className="wrap split">
          <div className="split-copy">
            <p className="eyebrow">{t("memberships.eyebrow")}</p>
            <h2 id="memberships-title">{t.rich("memberships.title", { em })}</h2>
            <div
              className="recognition-list"
              aria-label={t("memberships.listAria")}
            >
              {accreditations.map((accreditation) => (
                <article key={accreditation.name}>
                  <strong>{accreditation.name}</strong>
                  <p>{accreditation.description}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="arch-frame">
            <ProtectedPhoto
              src={siteImages.gardenMovement}
              alt={t("memberships.imageAlt")}
              width={960}
              height={1280}
              sizes="(max-width: 960px) 92vw, 46vw"
            />
            <p className="arch-frame-caption">{t("memberships.imageCaption")}</p>
          </div>
        </div>
      </section>

      <section className="cta-section" aria-labelledby="accreditation-cta-title">
        <div className="cta-panel">
          <p className="eyebrow">{t("cta.eyebrow")}</p>
          <h2 id="accreditation-cta-title">{t.rich("cta.title", { em })}</h2>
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
