"use client";

import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";

const aboutLinks = [
  { href: "/philosophy", key: "philosophy" },
  { href: "/history", key: "history" },
  { href: "/curriculum", key: "curriculum" },
] as const;

const navigationLinks = [
  { href: "/accreditation", key: "accreditation" },
  { href: "/playgroups", key: "playgroups" },
  { href: "/fun-run", key: "funRun" },
  { href: "/blog", key: "blog" },
  { href: "/contact", key: "contact" },
] as const;

export function Navigation() {
  const t = useTranslations("Navigation");
  const [isOpen, setIsOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsAboutOpen(false);
      }
    };
    const closeAboutOnOutsideClick = (event: PointerEvent) => {
      if (!aboutRef.current?.contains(event.target as Node)) {
        setIsAboutOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("pointerdown", closeAboutOnOutsideClick);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("pointerdown", closeAboutOnOutsideClick);
    };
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
          <div
            className="nav-dropdown"
            ref={aboutRef}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setIsAboutOpen(false);
              }
            }}
          >
            <button
              className="nav-dropdown-toggle"
              type="button"
              aria-expanded={isAboutOpen}
              aria-controls="about-menu"
              onClick={() => setIsAboutOpen((open) => !open)}
            >
              {t("about")}
              <ChevronDown aria-hidden="true" />
            </button>
            {isAboutOpen && (
              <ul className="nav-dropdown-menu" id="about-menu">
                {aboutLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} onClick={() => setIsAboutOpen(false)}>
                      {t(link.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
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
          <p className="mobile-nav-group">{t("about")}</p>
          {aboutLinks.map((link) => (
            <Link
              className="mobile-nav-sub"
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
            >
              {t(link.key)}
            </Link>
          ))}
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
