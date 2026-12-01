import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { CalendarDays, Clock3, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { InquiryForm } from "@/components/InquiryForm";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("TourPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/book-a-tour" },
  };
}

export default function BookATourPage() {
  const t = useTranslations("TourPage");

  return (
    <main>
      <section
        className="page-head leafy leaf-monstera-r"
        aria-labelledby="tour-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="tour-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>

      <section
        className="section leafy leaf-grass-b"
        aria-labelledby="tour-form-title"
      >
        <div className="wrap form-layout">
          <aside className="form-aside">
            <p className="eyebrow">{t("aside.eyebrow")}</p>
            <h2>{t("aside.title")}</h2>
            <p className="body-copy">{t("aside.body")}</p>
            <ul className="detail-list">
              <li>
                <CalendarDays aria-hidden="true" />
                <span>{t("aside.detailWeekdays")}</span>
              </li>
              <li>
                <Clock3 aria-hidden="true" />
                <span>{t("aside.detailDuration")}</span>
              </li>
              <li>
                <MapPin aria-hidden="true" />
                <span>{t("aside.detailAddress")}</span>
              </li>
            </ul>
            <div className="arch-frame aside-photo">
              <ProtectedPhoto
                src={siteImages.sensoryPainting}
                alt={t("aside.imageAlt")}
                width={1507}
                height={1600}
                sizes="(max-width: 960px) 92vw, 37vw"
              />
              <p className="arch-frame-caption">{t("aside.imageCaption")}</p>
            </div>
          </aside>
          <div className="form-panel">
            <h2 id="tour-form-title">{t("form.title")}</h2>
            <p>{t("form.body")}</p>
            <InquiryForm kind="tour" />
          </div>
        </div>
      </section>
    </main>
  );
}
