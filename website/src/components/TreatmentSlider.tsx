"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

const SERVICE_IMAGES: Record<string, string> = {
  "dental-examination": "/images/clinic-interior.jpg",
  "preventive-care": "/images/preventive-care-3d.jpg",
  "restorative-fillings": "/images/smile-care.jpg",
  "root-canal-care": "/images/sterilization-tech.jpg",
  "crowns-and-bridges": "/images/hero-dental-3d.jpg",
  "dental-implants": "/images/implant-care-3d.jpg",
};

export function TreatmentSlider() {
  const { lang, t } = useLanguage();
  const [index, setIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const total = SERVICES.length;
  const current = SERVICES[index];

  useEffect(() => {
    if (!autoPlay) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [autoPlay, total]);

  const goPrev = () => setIndex((prev) => (prev - 1 + total) % total);
  const goNext = () => setIndex((prev) => (prev + 1) % total);

  return (
    <div
      className="rounded-2xl border border-[var(--color-border)] bg-white shadow-sm"
      role="region"
      aria-roledescription="carousel"
      aria-label={lang === "bn" ? "দাঁতের চিকিৎসা সেবা স্লাইডার" : "Dental services showcase slider"}
    >
      <div className="grid items-center gap-6 p-6 md:grid-cols-12 md:p-8">
        <div className="md:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)]">
            <Image
              src={SERVICE_IMAGES[current.slug] || "/images/hero-dental-3d.jpg"}
              alt={t(current.title)}
              fill
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-500 ease-out hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between md:col-span-7">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="rounded-full bg-[var(--color-teal-100)] px-3 py-1 text-xs font-semibold text-[var(--color-navy-900)]">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>

              <button
                type="button"
                onClick={() => setAutoPlay((p) => !p)}
                className="rounded-md border border-[var(--color-border)] px-2.5 py-1 text-xs font-medium text-[var(--color-muted)] hover:border-[var(--color-navy-700)] hover:text-[var(--color-navy-900)]"
              >
                {autoPlay
                  ? lang === "bn"
                    ? "বিরতি"
                    : "Pause"
                  : lang === "bn"
                  ? "চালু করুন"
                  : "Play"}
              </button>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[var(--color-navy-900)]">
              {t(current.title)}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink)] sm:text-base">
              {t(current.overview)}
            </p>
            <p className="mt-3 text-xs text-[var(--color-muted)]">
              {t(current.suitabilityNote)}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-border)] pt-5">
            <Link
              href={`/treatments/${current.slug}`}
              className="inline-flex items-center rounded-lg bg-[var(--color-teal-600)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-teal-700)]"
            >
              {lang === "bn" ? "বিস্তারিত দেখুন" : "Read about this service"} &rarr;
            </Link>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label={lang === "bn" ? "পূর্ববর্তী সেবা" : "Previous service"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-navy-900)] transition-colors hover:bg-[var(--color-sky-50)]"
              >
                &larr;
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label={lang === "bn" ? "পরবর্তী সেবা" : "Next service"}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-navy-900)] transition-colors hover:bg-[var(--color-sky-50)]"
              >
                &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dot indicators */}
      <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[var(--color-border)] bg-[var(--color-sky-50)] px-4 py-3">
        {SERVICES.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={t(s.title)}
            aria-current={i === index ? "true" : undefined}
            className={`h-2.5 rounded-full transition-all ${
              i === index
                ? "w-7 bg-[var(--color-teal-600)]"
                : "w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-muted)]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
