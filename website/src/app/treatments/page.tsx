"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SERVICES, DEFAULT_BRANCH } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_IMAGES: Record<string, string> = {
  "dental-examination": "/images/clinic-interior.jpg",
  "preventive-care": "/images/preventive-care-3d.jpg",
  "restorative-fillings": "/images/smile-care.jpg",
  "root-canal-care": "/images/sterilization-tech.jpg",
  "crowns-and-bridges": "/images/hero-dental-3d.jpg",
  "dental-implants": "/images/implant-care-3d.jpg",
};

export default function TreatmentsPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="container-page py-12">
      <div className="max-w-3xl">
        <span className="inline-block rounded-full bg-teal-100 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-teal-800">
          {lang === "bn" ? "দাঁতের চিকিৎসা সেবা" : "Clinical Services"}
        </span>
        <h1 className="mt-3 text-3xl font-extrabold text-[var(--color-navy-900)] sm:text-4xl">
          {t(UI_STRINGS.sections.treatmentsHeading)}
        </h1>
        <p className="mt-3 text-base text-[var(--color-ink)]">
          {t(UI_STRINGS.sections.treatmentsLead)}
        </p>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((service) => (
          <article
            key={service.slug}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-teal-400 hover:shadow-md"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
              <Image
                src={SERVICE_IMAGES[service.slug] || "/images/hero-dental-3d.jpg"}
                alt={t(service.title)}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
                  {t(service.title)}
                </h2>
                <p className="mt-2.5 text-sm text-[var(--color-muted)]">
                  {t(service.shortDescription)}
                </p>
                <p className="mt-3 text-xs text-[var(--color-navy-700)]">
                  {t(service.suitabilityNote)}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                <Link
                  href={`/book?service=${service.slug}`}
                  className="rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:from-teal-700 hover:to-cyan-700"
                >
                  {lang === "bn" ? "বুক করুন" : "Book Consultation"}
                </Link>
                <Link
                  href={`/treatments/${service.slug}`}
                  className="inline-flex text-xs font-bold text-[var(--color-navy-700)] underline-offset-4 hover:text-teal-700 hover:underline"
                >
                  {t(UI_STRINGS.sections.readService)} &rarr;
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-cyan-200 bg-gradient-to-r from-sky-50 to-teal-50 p-6">
        <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
          {lang === "bn" ? "সেবা ও সময়সূচি জানতে যোগাযোগ করুন" : "Check Availability & Fees"}
        </h2>
        <p className="mt-2 text-sm text-[var(--color-ink)]">
          {lang === "bn"
            ? "প্রতিটি সেবা প্রতিদিন বা সব চিকিৎসকের কাছে উপলব্ধ নাও হতে পারে। অনলাইনে বুক করুন অথবা ক্লিনিকে ফোন করুন।"
            : "Not every service is available every day or with every practitioner. Book online or call our Chingrighata clinic to confirm availability."}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/book"
            className="inline-flex rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-700"
          >
            {t(UI_STRINGS.nav.bookNow)}
          </Link>
          <a
            href={DEFAULT_BRANCH.phoneHref}
            className="inline-flex rounded-lg border border-[var(--color-navy-900)] bg-white px-4 py-2.5 text-sm font-bold text-[var(--color-navy-900)] hover:bg-slate-50"
          >
            {DEFAULT_BRANCH.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
