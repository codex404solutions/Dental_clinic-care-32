"use client";

import React from "react";
import { DEFAULT_BRANCH } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { CallbackForm } from "@/components/CallbackForm";

export default function ContactPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="container-page py-12">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
          {lang === "bn" ? "যোগাযোগ ও অবস্থান" : "Contact & Location"}
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink)]">
          {lang === "bn"
            ? "শুধুমাত্র চিংড়িঘাটা, কলকাতা শাখার ঠিকানা, ফোন নম্বর এবং ক্লিনিকের সময়।"
            : "Verified contact details, clinic hours, and directions for our Chingrighata, Kolkata branch."}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-6">
          <section className="rounded-xl border border-[var(--color-border)] bg-white p-6">
            <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
              {t(DEFAULT_BRANCH.name)}
            </h2>

            <dl className="mt-4 space-y-4 text-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {t(UI_STRINGS.quickInfo.addressLabel)}
                </dt>
                <dd className="mt-1 text-[var(--color-ink)]">
                  {DEFAULT_BRANCH.addressLine1}
                  <br />
                  {DEFAULT_BRANCH.addressLine2}
                  <br />
                  {DEFAULT_BRANCH.cityStatePin}
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {t(UI_STRINGS.quickInfo.phoneLabel)}
                </dt>
                <dd className="mt-1">
                  <a
                    href={DEFAULT_BRANCH.phoneHref}
                    className="text-lg font-bold text-[var(--color-teal-700)] underline"
                  >
                    {DEFAULT_BRANCH.phoneDisplay}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                  {t(UI_STRINGS.quickInfo.hoursLabel)}
                </dt>
                <dd className="mt-1 space-y-1.5 text-[var(--color-ink)]">
                  {DEFAULT_BRANCH.hours.map((row) => (
                    <div key={row.days.en} className="flex justify-between gap-2">
                      <span className="font-medium">{t(row.days)}</span>
                      <span className={row.isClosed ? "font-semibold text-[var(--color-danger)]" : ""}>
                        {t(row.evening)}
                      </span>
                    </div>
                  ))}
                  <p className="pt-1 text-xs text-[var(--color-muted)]">
                    {t(DEFAULT_BRANCH.hours[0].morning)}
                  </p>
                  <p className="text-xs text-[var(--color-muted)]">
                    {t(DEFAULT_BRANCH.holidayNote)}
                  </p>
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={DEFAULT_BRANCH.phoneHref}
                className="rounded-lg bg-[var(--color-teal-600)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-teal-700)]"
              >
                {t(UI_STRINGS.hero.callAction)}
              </a>
              <a
                href={DEFAULT_BRANCH.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-[var(--color-navy-900)] px-4 py-2.5 text-sm font-semibold text-[var(--color-navy-900)]"
              >
                {t(UI_STRINGS.hero.directionsAction)}
              </a>
            </div>
          </section>
        </div>

        <div id="callback" className="lg:col-span-6">
          <CallbackForm />
        </div>
      </div>
    </div>
  );
}
