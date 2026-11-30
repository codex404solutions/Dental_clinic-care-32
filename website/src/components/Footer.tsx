"use client";

import React from "react";
import Link from "next/link";
import { CLINIC_PROFILE, DEFAULT_BRANCH } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, setLang, t } = useLanguage();

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-navy-900)] pb-20 text-slate-200 sm:pb-10">
      <div className="container-page py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h2 className="text-lg font-bold text-white">{CLINIC_PROFILE.name}</h2>
            <p className="mt-2 text-sm text-slate-300">{t(CLINIC_PROFILE.tagline)}</p>
            <p className="mt-3 text-sm text-slate-300">
              {DEFAULT_BRANCH.addressLine1}
              <br />
              {DEFAULT_BRANCH.addressLine2}
              <br />
              {DEFAULT_BRANCH.cityStatePin}
            </p>
            <p className="mt-3 text-sm">
              <a
                href={DEFAULT_BRANCH.phoneHref}
                className="font-semibold text-[var(--color-teal-100)] underline-offset-2 hover:underline"
              >
                {DEFAULT_BRANCH.phoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-xs text-slate-400">
              {t(UI_STRINGS.footer.branchNote)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              {t(UI_STRINGS.quickInfo.hoursLabel)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-300">
              {DEFAULT_BRANCH.hours.map((row) => (
                <li key={row.days.en}>
                  <span className="font-medium text-white">{t(row.days)}:</span>{" "}
                  {t(row.evening)}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-xs text-slate-400">
              {t(DEFAULT_BRANCH.holidayNote)}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
              {t(UI_STRINGS.footer.legal)}
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  href="/patient-information"
                  className="text-slate-200 underline-offset-2 hover:underline"
                >
                  {t(UI_STRINGS.footer.patientInfo)}
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-slate-200 underline-offset-2 hover:underline"
                >
                  {t(UI_STRINGS.footer.privacy)}
                </Link>
              </li>
              <li>
                <Link
                  href="/disclaimer"
                  className="text-slate-200 underline-offset-2 hover:underline"
                >
                  {t(UI_STRINGS.footer.disclaimer)}
                </Link>
              </li>
              <li>
                <Link
                  href="/patient-information#grievance"
                  className="text-slate-200 underline-offset-2 hover:underline"
                >
                  {t(UI_STRINGS.footer.grievance)}
                </Link>
              </li>
            </ul>

            <div className="mt-5">
              <span className="block text-xs font-medium text-slate-400">
                {t(UI_STRINGS.footer.language)}
              </span>
              <div className="mt-1.5 inline-flex rounded border border-slate-600 p-0.5 text-xs">
                <button
                  type="button"
                  onClick={() => setLang("en")}
                  className={`rounded px-2.5 py-1 ${
                    lang === "en" ? "bg-[var(--color-teal-600)] text-white" : "text-slate-300"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("bn")}
                  className={`rounded px-2.5 py-1 ${
                    lang === "bn" ? "bg-[var(--color-teal-600)] text-white" : "text-slate-300"
                  }`}
                >
                  বাংলা
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-slate-700 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            &copy; 2026 {CLINIC_PROFILE.name}. All rights reserved. &bull; Developed by{" "}
            <a
              href="https://codex404solutions.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              CodeX404
            </a>
          </p>
          <p>Last updated: {CLINIC_PROFILE.lastUpdated}</p>
        </div>
      </div>

      {/* Desktop floating quick actions */}
      <div className="fixed bottom-5 right-5 z-30 hidden items-center gap-2 sm:flex">
        <a
          href="https://wa.me/919051399960?text=Hello%20CARE%2032%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20a%20dental%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-emerald-700/20 bg-[#128c7e] px-4 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[#0e7266]"
        >
          WhatsApp
        </a>
        <Link
          href="/book"
          className="inline-flex items-center gap-2 rounded-full bg-[var(--color-teal-600)] px-4 py-2.5 text-xs font-bold text-white shadow-md transition-transform hover:-translate-y-0.5 hover:bg-[var(--color-teal-700)]"
        >
          {t(UI_STRINGS.nav.bookNow)}
        </Link>
      </div>

      {/* Mobile quick-action bar */}
      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-[var(--color-border)] bg-white p-2 shadow-lg sm:hidden">
        <Link
          href="/book"
          className="flex-1 rounded-lg bg-[var(--color-teal-600)] py-2.5 text-center text-xs font-bold text-white"
        >
          {t(UI_STRINGS.nav.bookNow)}
        </Link>
        <a
          href="https://wa.me/919051399960?text=Hello%20CARE%2032%20Dental%20Clinic%2C%20I%20would%20like%20to%20book%20a%20dental%20consultation."
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 rounded-lg bg-[#128c7e] py-2.5 text-center text-xs font-bold text-white"
        >
          WhatsApp
        </a>
        <a
          href={DEFAULT_BRANCH.phoneHref}
          className="flex-1 rounded-lg border border-[var(--color-navy-900)] py-2.5 text-center text-xs font-bold text-[var(--color-navy-900)]"
        >
          {t(UI_STRINGS.nav.callClinic)}
        </a>
      </div>
    </footer>
  );
}
