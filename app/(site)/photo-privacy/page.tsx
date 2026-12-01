import { getTranslations } from "next-intl/server";

export async function generateMetadata() {
  const t = await getTranslations("PhotoPrivacy");
  return { title: t("title"), alternates: { canonical: "/photo-privacy" } };
}

export default async function PhotoPrivacyPage() {
  const t = await getTranslations("PhotoPrivacy");
  const footer = await getTranslations("Footer");
  return (
    <main>
      <section className="page-head leafy leaf-palm-br">
        <div className="wrap">
          <h1>{t("title")}</h1>
          <p className="lede">{t("purpose")}</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap post-body">
          <h2>{t("publication")}</h2>
          <p>{t("permission")}</p>
          <p>{t("audience")}</p>
          <h2>{t("requests")}</h2>
          <p>{t("withdrawal")}</p>
          <p>{t("contact")}</p>
          <p><a href="mailto:annabels@annabels.ac.th">annabels@annabels.ac.th</a><br />
            <a href="tel:+6623918181">02 391 8181</a></p>
          <address>Annabel’s Early Years<br />{footer("address")}</address>
          <p>{t("rights")}</p>
        </div>
      </section>
    </main>
  );
}
