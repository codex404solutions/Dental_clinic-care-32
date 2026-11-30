"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { DEFAULT_BRANCH, type ServiceInfo } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_IMAGES: Record<string, string> = {
  "dental-examination": "/images/hero-dental-3d.jpg",
  "preventive-care": "/images/preventive-care-3d.jpg",
  "restorative-fillings": "/images/preventive-care-3d.jpg",
  "root-canal-care": "/images/implant-care-3d.jpg",
  "crowns-and-bridges": "/images/implant-care-3d.jpg",
  "dental-implants": "/images/implant-care-3d.jpg",
};

export function TreatmentDetailClient({ service }: { service: ServiceInfo }) {
  const { lang, t } = useLanguage();

  return (
    <div className="container-page py-12">
      <nav aria-label="Breadcrumb" className="text-xs font-medium text-[var(--color-muted)]">
        <Link href="/" className="hover:underline">
          {lang === "bn" ? "হোম" : "Home"}
        </Link>{" "}
        /{" "}
        <Link href="/treatments" className="hover:underline">
          {lang === "bn" ? "চিকিৎসা সেবা" : "Treatments"}
        </Link>{" "}
        / <span className="text-[var(--color-navy-900)]">{t(service.title)}</span>
      </nav>

      <article className="mt-6 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
            {t(service.title)}
          </h1>
          <p className="mt-4 text-base text-[var(--color-ink)]">{t(service.overview)}</p>

          <div className="mt-6 space-y-5">
            <section className="rounded-xl border border-[var(--color-border)] bg-white p-5">
              <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
                {lang === "bn" ? "পরামর্শে কী অন্তর্ভুক্ত থাকে" : "What a Consultation Involves"}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink)]">
                {t(service.consultationDetails)}
              </p>
            </section>

            <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-5">
              <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
                {lang === "bn" ? "উপযুক্ততা ও ফি" : "Suitability & Fees"}
              </h2>
              <p className="mt-2 text-sm text-[var(--color-ink)]">
                {t(service.suitabilityNote)}
              </p>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={DEFAULT_BRANCH.phoneHref}
              className="rounded-lg bg-[var(--color-teal-600)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-teal-700)]"
            >
              {lang === "bn" ? "ফোন করুন" : "Call the clinic"} ({DEFAULT_BRANCH.phoneDisplay})
            </a>
            <Link
              href="/contact#callback"
              className="rounded-lg border border-[var(--color-navy-900)] px-5 py-2.5 text-sm font-semibold text-[var(--color-navy-900)]"
            >
              {lang === "bn" ? "কলব্যাক অনুরোধ" : "Request a callback"}
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-2">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl">
              <Image
                src={SERVICE_IMAGES[service.slug] || "/images/hero-dental-3d.jpg"}
                alt={t(service.title)}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
