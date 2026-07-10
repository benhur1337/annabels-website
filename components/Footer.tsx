import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
  { href: "/", label: "Home" },
  { href: "/philosophy", label: "Philosophy" },
  { href: "/accreditation", label: "Accreditation" },
  { href: "/book-a-tour", label: "Book a tour" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-invite">
          <h2>Every big journey begins in a small garden.</h2>
          <Link className="text-link" href="/book-a-tour">
            Book a tour
            <ArrowRight aria-hidden="true" />
          </Link>
        </div>

        <div className="footer-main">
          <div className="footer-brand">
            <Link href="/" aria-label="Annabel's Early Years home">
              <span className="logo-mask" aria-hidden="true" />
            </Link>
            <p>
              A nurturing, nature-connected international kindergarten for
              children aged 1–6 in Ekkamai, Bangkok.
            </p>
            <div className="social-links" aria-label="Social media">
              <Link
                href="https://www.facebook.com/annabelsearlyyears"
                target="_blank"
                rel="noreferrer"
                aria-label="Annabel's Early Years on Facebook"
              >
                <FacebookIcon />
              </Link>
              <Link
                href="https://www.instagram.com/annabelsearlyyears"
                target="_blank"
                rel="noreferrer"
                aria-label="Annabel's Early Years on Instagram"
              >
                <InstagramIcon />
              </Link>
            </div>
          </div>

          <div className="footer-column">
            <h3 className="footer-heading">Explore</h3>
            <nav aria-label="Footer navigation">
              {footerLinks.map((link) => (
                <Link href={link.href} key={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-column footer-contact">
            <h3 className="footer-heading">Come and say hello</h3>
            <a href="mailto:annabels@annabels.ac.th">annabels@annabels.ac.th</a>
            <a href="tel:+6623918181">02 391 8181</a>
            <address>
              19 Ekamai Soi 10, Sukhumvit 63 Road,
              <br />
              Phrakhanong Nua, Wattana, Bangkok 10110
            </address>
            <Link
              className="text-link"
              href="https://maps.google.com/?q=19+Ekamai+Soi+10+Sukhumvit+63+Road+Bangkok+10110"
              target="_blank"
              rel="noreferrer"
            >
              Open in Google Maps
              <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Annabel&apos;s Early Years</p>
          <p>Growing together since 2002</p>
        </div>
      </div>
    </footer>
  );
}
