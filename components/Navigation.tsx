"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

const navigationLinks = [
  { href: "/philosophy", key: "philosophy" },
  { href: "/accreditation", key: "accreditation" },
  { href: "/playgroups", key: "playgroups" },
  { href: "/fun-run", key: "funRun" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export function Navigation() {
  const t = useTranslations("Navigation");
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <header className="site-header">
      <div className="nav-shell wrap">
        <Link
          className="nav-logo"
          href="/"
          aria-label={t("homeAria")}
          onClick={() => setIsOpen(false)}
        >
          <span className="logo-mask" aria-hidden="true" />
        </Link>

        <nav className="desktop-nav" aria-label={t("primaryAria")}>
          {navigationLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="nav-end">
          <LocaleSwitcher />
          <Link className="btn btn-solid" href="/book-a-tour">
            {t("bookATour")}
          </Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? t("closeMenu") : t("openMenu")}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label={t("mobileAria")}
        >
          <Link href="/" onClick={() => setIsOpen(false)}>
            {t("home")}
          </Link>
          {navigationLinks.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
          <div className="mobile-nav-actions">
            <Link
              className="btn btn-solid"
              href="/book-a-tour"
              onClick={() => setIsOpen(false)}
            >
              {t("bookATour")}
            </Link>
            <LocaleSwitcher />
          </div>
        </nav>
      )}
    </header>
  );
}
