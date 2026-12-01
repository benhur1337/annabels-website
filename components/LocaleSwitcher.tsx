"use client";

import { Globe } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState, useTransition } from "react";
import { setLocale } from "@/i18n/actions";
import { localeNames, locales, type Locale } from "@/i18n/config";

export function LocaleSwitcher() {
  const locale = useLocale();
  const t = useTranslations("LocaleSwitcher");
  const [isOpen, setIsOpen] = useState(false);
  const [isPending, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("pointerdown", closeOnOutsideClick);
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      window.removeEventListener("pointerdown", closeOnOutsideClick);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  function chooseLocale(nextLocale: Locale) {
    setIsOpen(false);
    if (nextLocale === locale) return;
    startTransition(async () => {
      await setLocale(nextLocale);
    });
  }

  return (
    <div className="lang-switcher" ref={containerRef}>
      <button
        className="lang-toggle"
        type="button"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-label={t("label")}
        disabled={isPending}
        onClick={() => setIsOpen((open) => !open)}
      >
        <Globe aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
      </button>
      {isOpen && (
        <ul className="lang-menu" role="listbox" aria-label={t("label")}>
          {locales.map((option) => (
            <li key={option}>
              <button
                type="button"
                role="option"
                aria-selected={option === locale}
                lang={option}
                onClick={() => chooseLocale(option)}
              >
                {localeNames[option]}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
