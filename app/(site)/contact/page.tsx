import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { InquiryForm } from "@/components/InquiryForm";
import { siteImages } from "@/lib/site-images";

const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

// Kept in English so Google Maps geocoding stays reliable in every locale.
const mapQuery =
  "19 Ekamai Soi 10, Sukhumvit 63 Road, Phrakhanong Nua, Wattana, Bangkok 10110";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("ContactPage.metadata");

  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/contact" },
  };
}

export default function ContactPage() {
  const t = useTranslations("ContactPage");

  return (
    <main>
      <section
        className="page-head leafy leaf-palm-br"
        aria-labelledby="contact-title"
      >
        <div className="wrap">
          <p className="eyebrow">{t("head.eyebrow")}</p>
          <h1 id="contact-title">{t.rich("head.title", { em })}</h1>
          <p className="lede">{t("head.lede")}</p>
        </div>
      </section>

      <section
        className="section leafy leaf-banana-bl"
        aria-labelledby="contact-form-title"
      >
        <div className="wrap form-layout">
          <aside className="form-aside">
            <p className="eyebrow">{t("aside.eyebrow")}</p>
            <h2>{t("aside.title")}</h2>
            <div className="contact-methods">
              <a href="mailto:annabels@annabels.ac.th">
                <span className="method-icon">
                  <Mail aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>{t("aside.emailLabel")}</small>
                  annabels@annabels.ac.th
                </span>
              </a>
              <a href="tel:+6623918181">
                <span className="method-icon">
                  <Phone aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>{t("aside.telephoneLabel")}</small>
                  02 391 8181
                </span>
              </a>
              <div>
                <span className="method-icon">
                  <MapPin aria-hidden="true" />
                </span>
                <span className="method-body">
                  <small>{t("aside.addressLabel")}</small>
                  {t("aside.address")}
                </span>
              </div>
            </div>
            <div className="photo-frame aside-photo">
              <ProtectedPhoto
                src={siteImages.projectedLightLearning}
                alt={t("aside.imageAlt")}
                width={1280}
                height={852}
                sizes="(max-width: 960px) 92vw, 37vw"
              />
            </div>
          </aside>
          <div className="form-panel">
            <h2 id="contact-form-title">{t("form.title")}</h2>
            <p>{t("form.body")}</p>
            <InquiryForm kind="contact" />
          </div>
        </div>
      </section>

      <section
        className="section section-wash leafy leaf-fern-tr"
        aria-labelledby="map-title"
      >
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">{t("map.eyebrow")}</p>
            <h2 id="map-title">{t.rich("map.title", { em })}</h2>
          </div>
          <div className="map-frame">
            <iframe
              src={`https://www.google.com/maps?q=${encodeURIComponent(mapQuery)}&output=embed`}
              title={t("map.iframeTitle")}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>
    </main>
  );
}
