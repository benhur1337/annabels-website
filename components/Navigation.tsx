"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navigationLinks = [
  { href: "/philosophy", label: "Philosophy" },
  { href: "/accreditation", label: "Accreditation" },
  { href: "/contact", label: "Contact" },
];

export function Navigation() {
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
          aria-label="Annabel's Early Years home"
          onClick={() => setIsOpen(false)}
        >
          <span className="logo-mask" aria-hidden="true" />
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navigationLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="nav-end">
          <Link className="btn btn-solid" href="/book-a-tour">
            Book a tour
          </Link>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {isOpen && (
        <nav
          className="mobile-nav"
          id="mobile-navigation"
          aria-label="Mobile navigation"
        >
          <Link href="/" onClick={() => setIsOpen(false)}>
            Home
          </Link>
          {navigationLinks.map((link) => (
            <Link
              href={link.href}
              key={link.href}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            className="btn btn-solid"
            href="/book-a-tour"
            onClick={() => setIsOpen(false)}
          >
            Book a tour
          </Link>
        </nav>
      )}
    </header>
  );
}
