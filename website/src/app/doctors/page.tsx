"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CLINICIANS, DEFAULT_BRANCH } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const DOCTOR_IMAGES: Record<string, string> = {
  "dr-neha-roy": "/images/doctor-neha.jpg",
  "dr-prakash-mishra": "/images/doctor-prakash.jpg",
};

export default function DoctorsPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="container-page py-12">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-teal-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
          {lang === "bn" ? "চিংড়িঘাটা চিকিৎসক দল" : "Chingrighata Clinical Team"}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[var(--color-navy-900)] sm:text-4xl">
          {t(UI_STRINGS.sections.doctorsHeading)}
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink)]">
          {t(UI_STRINGS.sections.doctorsLead)}
        </p>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {CLINICIANS.map((doc) => (
          <article
            key={doc.id}
            className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:border-teal-400 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <Image
                src={DOCTOR_IMAGES[doc.id] || "/images/doctor-neha.jpg"}
                alt={t(doc.name)}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top"
              />
            </div>
            <div className="p-6">
              <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
                {t(doc.name)}
              </h2>
              <p className="mt-1 text-sm font-semibold text-teal-700">
                {doc.qualification}
              </p>
              <dl className="mt-4 space-y-2.5 text-sm text-[var(--color-ink)]">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    {lang === "bn" ? "ভূমিকা" : "Role"}
                  </dt>
                  <dd>{t(doc.role)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    {lang === "bn" ? "রেজিস্ট্রেশন" : "Registration"}
                  </dt>
                  <dd>{t(doc.registrationNote)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
                    {lang === "bn" ? "উপলব্ধতা" : "Availability"}
                  </dt>
                  <dd>{t(doc.availability)}</dd>
                </div>
              </dl>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href={`/book?doctor=${doc.id}`}
                  className="rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-4 py-2.5 text-xs font-bold text-white shadow-xs hover:from-teal-700 hover:to-cyan-700"
                >
                  {lang === "bn" ? "অনলাইনে স্লট বুক করুন" : "Book Online with Doctor"}
                </Link>
                <a
                  href={DEFAULT_BRANCH.phoneHref}
                  className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-[var(--color-navy-900)] hover:bg-slate-50"
                >
                  {DEFAULT_BRANCH.phoneDisplay}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
