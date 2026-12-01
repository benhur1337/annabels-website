import Link from "next/link";
import { ArrowRight, CalendarDays } from "lucide-react";
import { useTranslations } from "next-intl";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-8h2.75l.41-3H13.5V8.08c0-.87.25-1.46 1.58-1.46h1.69V3.94c-.29-.04-1.3-.12-2.47-.12-2.44 0-4.11 1.49-4.11 4.23V10H7.43v3h2.76v8h3.31Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="18" height="18" x="3" y="3" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

const footerLinks = [
  { href: "/", key: "home" },
  { href: "/philosophy", key: "philosophy" },
  { href: "/history", key: "history" },
  { href: "/curriculum", key: "curriculum" },
  { href: "/accreditation", key: "accreditation" },
  { href: "/playgroups", key: "playgroups" },
  { href: "/fun-run", key: "funRun" },
  { href: "/blog", key: "blog" },
  { href: "/book-a-tour", key: "bookATour" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer() {
  const t = useTranslations("Footer");
  const privacy = useTranslations("PhotoPrivacy");
  const tNav = useTranslations("Navigation");

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-invite">
          <h2>{t("invite")}</h2>
          <Link className="text-link" href="/book-a-tour">
            {t("bookATour")}
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label={tNav("homeAria")}>
              <span className="logo-mask" aria-hidden="true" />
            </Link>
            <p>{t("description")}</p>
            <Link className="btn btn-outline footer-calendar" href="/calendar">
              <CalendarDays aria-hidden="true" />
              {t("calendar")}
            </Link>
            <div className="social-links" aria-label={t("socialAria")}>
              <Link
                href="https://www.facebook.com/annabelsearlyyears"
                target="_blank"
                rel="noreferrer"
                aria-label={t("facebookAria")}
              >
                <FacebookIcon />
              </Link>
              <Link
                href="https://www.instagram.com/annabelsearlyyears"
                target="_blank"
                rel="noreferrer"
                aria-label={t("instagramAria")}
              >
                <InstagramIcon />
              </Link>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">{t("explore")}</h3>
            <nav aria-label={t("footerNavAria")}>
              {footerLinks.map((link) => (
                <Link href={link.href} key={link.href}>
                  {tNav(link.key)}
                </Link>
              ))}
              <Link href="/careers">{t("careers")}</Link>
            </nav>
          </div>

          <div className="footer-column footer-contact">
            <h3 className="footer-heading">{t("hello")}</h3>
            <a href="mailto:annabels@annabels.ac.th">annabels@annabels.ac.th</a>
            <a href="tel:+6623918181">02 391 8181</a>
            <address>{t("address")}</address>
            <Link
              className="text-link"
              href="https://maps.google.com/?q=19+Ekamai+Soi+10+Sukhumvit+63+Road+Bangkok+10110"
              target="_blank"
              rel="noreferrer"
            >
              {t("openInMaps")}
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>{t("copyright", { year: new Date().getFullYear() })}</p>
          <Link href="/photo-privacy">{privacy("title")}</Link>
          <p>{t("tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
