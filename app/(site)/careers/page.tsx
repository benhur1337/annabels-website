import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { HeartHandshake, Leaf, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { CareerForm } from "@/components/CareerForm";
import { siteImages } from "@/lib/site-images";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("CareersPage.metadata");
  return { title: t("title"), description: t("description"), alternates: { canonical: "/careers" } };
}

export default function CareersPage() {
  const t = useTranslations("CareersPage");
  return (
    <main>
      <section className="page-head leafy leaf-monstera-r" aria-labelledby="careers-title">
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="careers-title">{t.rich("head.title", { em: chunks => <em>{chunks}</em> })}</h1>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>
      <section className="section leafy leaf-grass-b" aria-labelledby="career-form-title">
        <div className="wrap form-layout">
          <aside className="form-aside">
            <p className="eyebrow">{t("aside.eyebrow")}</p>
            <h2>{t("aside.title")}</h2>
            <p className="body-copy">{t("aside.body")}</p>
            <ul className="detail-list">
              <li><Leaf aria-hidden="true" /><span>{t("aside.valuePlay")}</span></li>
              <li><HeartHandshake aria-hidden="true" /><span>{t("aside.valueCare")}</span></li>
              <li><Mail aria-hidden="true" /><a href="mailto:annabels@annabels.ac.th">annabels@annabels.ac.th</a></li>
            </ul>
            <div className="arch-frame aside-photo">
              <ProtectedPhoto src={siteImages.guidedSandPlay} alt={t("aside.imageAlt")} width={1280} height={852} sizes="(max-width: 960px) 92vw, 37vw" />
            </div>
          </aside>
          <div className="form-panel">
            <h2 id="career-form-title">{t("form.title")}</h2>
            <p>{t("form.body")}</p>
            <CareerForm />
          </div>
        </div>
      </section>
    </main>
  );
}
