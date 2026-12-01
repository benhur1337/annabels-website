import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { ArrowDown, ArrowRight, Baby, CalendarDays, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";

const galleryColumns = [
  [
    { file: "sand-and-wheels", key: "sand", shape: "landscape" },
    { file: "messy-painting", key: "painting", shape: "portrait" },
  ],
  [
    { file: "small-world-play", key: "smallWorld", shape: "landscape" },
    { file: "sensory-tray", key: "tray", shape: "portrait" },
  ],
  [{ file: "sensory-wonder", key: "sensory", shape: "tall" }],
] as const;

const detailIcons = { day: CalendarDays, time: Clock, ages: Baby };
const em = (chunks: React.ReactNode) => <em>{chunks}</em>;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("PlaygroupsPage.metadata");
  return {
    title: t("title"),
    description: t("description"),
    alternates: { canonical: "/playgroups" },
  };
}

export default function PlaygroupsPage() {
  const t = useTranslations("PlaygroupsPage");
  const tFooter = useTranslations("Footer");

  return (
    <main className="playgroups-page">
      <section className="playgroup-hero leafy leaf-canopy-tr" aria-labelledby="playgroups-title">
        <div className="wrap playgroup-hero-grid">
          <div className="playgroup-hero-copy">
            <p className="eyebrow">{t("head.eyebrow")}</p>
            <h1 id="playgroups-title">{t("head.title")}</h1>
            <p className="playgroup-hero-subtitle">{t.rich("head.subtitle", { em })}</p>
            <p className="lede">{t("head.lede")}</p>
            <div className="playgroup-hero-actions">
              <a className="btn btn-solid" href="#playgroups-visit">
                {t("head.joinButton")}<ArrowRight aria-hidden="true" />
              </a>
              <a className="text-link" href="#playgroups-gallery">
                {t("head.galleryButton")}<ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="playgroup-hero-photos">
            <figure className="playgroup-hero-main">
              <div className="playgroup-hero-image">
                <ProtectedPhoto src="/media/playgroups/garden-together.webp" alt={t("photos.garden.alt")} fill sizes="(max-width: 960px) 92vw, 50vw" preload />
              </div>
              <figcaption>{t("photos.garden.caption")}</figcaption>
            </figure>
            <figure className="playgroup-hero-inset">
              <ProtectedPhoto src="/media/playgroups/mud-kitchen.webp" alt={t("photos.kitchen.alt")} fill sizes="(max-width: 640px) 30vw, 180px" />
            </figure>
            <span className="playgroup-flower" aria-hidden="true">✳</span>
          </div>
        </div>
      </section>

      <section className="playgroup-details" aria-label={t("details.title")}>
        <dl className="wrap playgroup-facts">
          {(["day", "time", "ages"] as const).map((detail) => {
            const Icon = detailIcons[detail];
            return (
              <div key={detail}>
                <Icon aria-hidden="true" />
                <div>
                  <dt>{t(`details.${detail}.label`)}</dt>
                  <dd>{t(`details.${detail}.value`)}</dd>
                  <p>{t(`details.${detail}.note`)}</p>
                </div>
              </div>
            );
          })}
        </dl>
      </section>

      <section className="section playgroup-gallery-section leafy leaf-fern-br" id="playgroups-gallery" aria-labelledby="playgroups-gallery-title">
        <div className="wrap">
          <div className="playgroup-gallery-head">
            <div className="section-head">
              <p className="eyebrow">{t("gallery.eyebrow")}</p>
              <h2 id="playgroups-gallery-title">{t.rich("gallery.title", { em })}</h2>
            </div>
            <p className="body-copy">{t("gallery.body")}</p>
          </div>
          <div className="playgroup-gallery">
            {galleryColumns.map((column, index) => (
              <div className="playgroup-gallery-column" key={index}>
                {column.map((photo) => (
                  <figure className={`playgroup-photo playgroup-photo-${photo.shape}`} key={photo.key}>
                    <div className="playgroup-photo-image">
                      <ProtectedPhoto src={`/media/playgroups/${photo.file}.webp`} alt={t(`photos.${photo.key}.alt`)} fill sizes="(max-width: 640px) 92vw, (max-width: 960px) 44vw, 30vw" />
                    </div>
                    <figcaption>{t(`photos.${photo.key}.caption`)}</figcaption>
                  </figure>
                ))}
                {index === 2 && (
                  <div className="playgroup-gallery-note">
                    <span aria-hidden="true">✳</span>
                    <p>{t("gallery.note")}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-wash leafy leaf-grass-br" id="playgroups-visit" aria-labelledby="playgroups-fees-title">
        <div className="wrap playgroup-visit-grid">
          <div className="playgroup-pricing">
            <p className="eyebrow">{t("fees.eyebrow")}</p>
            <h2 id="playgroups-fees-title">{t("fees.title")}</h2>
            <p className="body-copy">{t("fees.body")}</p>
            <dl className="playgroup-fees">
              {(["standard", "firstChild", "secondChild", "bambi"] as const).map((fee) => (
                <div key={fee}>
                  <dt>{t(`fees.${fee}.label`)}</dt>
                  <dd>{t(`fees.${fee}.price`)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="split-copy playgroup-contact">
            <p className="eyebrow">{t("contact.eyebrow")}</p>
            <h2>{t.rich("contact.title", { em })}</h2>
            <p className="body-copy">{t("contact.body")}</p>
            <a className="btn btn-solid" href="mailto:annabels@annabels.ac.th">
              {t("contact.button")}<ArrowRight aria-hidden="true" />
            </a>
            <div className="contact-methods">
              <a href="mailto:annabels@annabels.ac.th">
                <span className="method-icon"><Mail aria-hidden="true" /></span>
                <span className="method-body"><small>{t("contact.emailLabel")}</small>annabels@annabels.ac.th</span>
              </a>
              <a href="tel:+6623918181">
                <span className="method-icon"><Phone aria-hidden="true" /></span>
                <span className="method-body"><small>{t("contact.phoneLabel")}</small>02 391 8181</span>
              </a>
              <div>
                <span className="method-icon"><MapPin aria-hidden="true" /></span>
                <span className="method-body"><small>{t("contact.addressLabel")}</small>{tFooter("address")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
