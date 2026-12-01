import type { Metadata } from "next";
import { ProtectedPhoto } from "@/components/ProtectedPhoto";
import { CalendarDays, Mail, Phone } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTranslations } from "next-intl/server";
import { RUNNER_FEE_BAHT } from "@/lib/fun-run";
import { FunRunForm } from "@/components/FunRunForm";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("FunRun");
  return { title: t("meta"), description: t("intro"), alternates: { canonical: "/fun-run" } };
}

export default function FunRunPage() {
  const t = useTranslations("FunRun");
  return (
    <main className="section leafy leaf-grass-b">
      <div className="wrap form-layout">
        <header className="form-aside fun-run-intro">
          <h1>{t("title")}</h1>
          <p className="run-date"><CalendarDays aria-hidden="true" /><time dateTime="2027-01-16T07:00:00+07:00">{t("schedule")}</time></p>
          <p className="body-copy">{t("intro")}</p>
          <p className="run-fee">{t("fee", { amount: RUNNER_FEE_BAHT })} {t("free")}</p>
          <div className="arch-frame aside-photo">
            <ProtectedPhoto src="/media/photos/garden-movement.webp" alt="" width={1280} height={852} sizes="(max-width: 960px) 92vw, 37vw" />
          </div>
          <p className="body-copy">{t("paymentHelp")}</p>
          <ul className="detail-list">
            <li><Mail aria-hidden="true" /><a href="mailto:annabels@annabels.ac.th">annabels@annabels.ac.th</a></li>
            <li><Phone aria-hidden="true" /><a href="tel:+6623918181">02 391 8181</a></li>
          </ul>
        </header>
        <section className="form-panel" aria-labelledby="registration-title">
          <h2 id="registration-title">{t("register")}</h2>
          <p>{t("instructions")}</p>
          <FunRunForm />
        </section>
      </div>
    </main>
  );
}
