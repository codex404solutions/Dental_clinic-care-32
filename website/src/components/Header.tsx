"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CLINIC_PROFILE, DEFAULT_BRANCH } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { href: "/", label: UI_STRINGS.nav.home },
    { href: "/about", label: UI_STRINGS.nav.about },
    { href: "/treatments", label: UI_STRINGS.nav.treatments },
    { href: "/doctors", label: UI_STRINGS.nav.doctors },
    { href: "/patient-information", label: UI_STRINGS.nav.patientInfo },
    { href: "/contact", label: UI_STRINGS.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-white)]/95 backdrop-blur">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-[var(--color-navy-900)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        {t(UI_STRINGS.nav.skipToContent)}
      </a>

      <div className="bg-gradient-to-r from-[#06182c] via-[#0b2545] to-[#0f766e] py-1.5 text-xs text-slate-100">
        <div className="container-page flex flex-wrap items-center justify-between gap-2">
          <span className="font-medium">
            {t(DEFAULT_BRANCH.locality)} • {t(UI_STRINGS.quickInfo.eveningSummary)}
          </span>
          <a
            href={DEFAULT_BRANCH.phoneHref}
            className="font-bold text-cyan-200 underline-offset-2 hover:text-white hover:underline"
          >
            {DEFAULT_BRANCH.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="container-page flex h-16 items-center justify-between gap-3">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 text-left"
          onClick={() => setMenuOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--color-navy-900)] text-sm font-bold text-white"
          >
            32
          </span>
          <span className="min-w-0">
            <span className="block truncate text-base font-bold tracking-tight text-[var(--color-navy-900)]">
              {CLINIC_PROFILE.shortName} Dental Clinic
            </span>
            <span className="block truncate text-[11px] font-medium text-[var(--color-muted)]">
              {t(CLINIC_PROFILE.tagline)}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-md px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[var(--color-teal-100)] text-[var(--color-navy-900)] font-semibold"
                    : "text-[var(--color-navy-700)] hover:bg-[var(--color-sky-50)]"
                }`}
              >
                {t(item.label)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex rounded-md border border-[var(--color-border)] bg-[var(--color-sky-50)] p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded px-2 py-1.5 transition-colors ${
                lang === "en"
                  ? "bg-[var(--color-navy-900)] text-white"
                  : "text-[var(--color-navy-700)] hover:bg-white"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={`rounded px-2 py-1.5 transition-colors ${
                lang === "bn"
                  ? "bg-[var(--color-navy-900)] text-white"
                  : "text-[var(--color-navy-700)] hover:bg-white"
              }`}
            >
              বাংলা
            </button>
          </div>

          <Link
            href="/book"
            className="hidden rounded-lg bg-[var(--color-teal-600)] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-teal-700)] sm:inline-flex"
          >
            {t(UI_STRINGS.nav.bookNow)}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-navy-900)] lg:hidden"
          >
            <svg
              aria-hidden="true"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-[var(--color-border)] bg-white px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`block rounded-md px-3 py-2.5 text-sm font-medium ${
                      active
                        ? "bg-[var(--color-teal-100)] font-semibold text-[var(--color-navy-900)]"
                        : "text-[var(--color-navy-700)] hover:bg-[var(--color-sky-50)]"
                    }`}
                  >
                    {t(item.label)}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/book"
                onClick={() => setMenuOpen(false)}
                className="block rounded-lg bg-[var(--color-teal-600)] px-3 py-2.5 text-center text-sm font-semibold text-white"
              >
                {t(UI_STRINGS.nav.bookNow)}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
