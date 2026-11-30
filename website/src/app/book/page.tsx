"use client";

import React, { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AppointmentBooking } from "@/components/AppointmentBooking";
import { DEFAULT_BRANCH } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

function BookPageContent() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || undefined;
  const initialDoctor = searchParams.get("doctor") || undefined;

  return (
    <div className="container-page py-10 md:py-14">
      <div className="max-w-3xl">
        <p className="inline-block rounded-full bg-[var(--color-teal-100)] px-3.5 py-1 text-xs font-semibold text-[var(--color-navy-900)]">
          {lang === "bn"
            ? "চিংড়িঘাটা, কলকাতা • অনলাইন বুকিং"
            : "Chingrighata, Kolkata • Online Scheduling"}
        </p>
        <h1 className="mt-3 text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
          {lang === "bn"
            ? "অনলাইন ডেন্টাল অ্যাপয়েন্টমেন্ট"
            : "Book Your Dental Consultation"}
        </h1>
        <p className="mt-3 text-base text-[var(--color-muted)]">
          {lang === "bn"
            ? "সোমবার থেকে শনিবার সন্ধ্যা ৬:০০ থেকে রাত ৯:০০ পর্যন্ত উপলব্ধ স্লট থেকে আপনার পছন্দের সময় বেছে নিন।"
            : "Choose your preferred treatment, practitioner, and evening slot (Mon–Sat, 6:00 PM – 9:00 PM). Morning visits can also be arranged by calling the clinic."}
        </p>
      </div>

      <div className="mt-8">
        <AppointmentBooking
          key={`${initialService || ""}-${initialDoctor || ""}`}
          initialServiceSlug={initialService}
          initialDoctorId={initialDoctor}
        />
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-5">
          <h2 className="text-sm font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "সকালের জরুরি ভিজিট" : "Need a Morning Slot?"}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
            {t(DEFAULT_BRANCH.hours[0].morning)}
          </p>
          <a
            href={DEFAULT_BRANCH.phoneHref}
            className="mt-3 inline-block text-xs font-bold text-[var(--color-teal-700)] underline"
          >
            {DEFAULT_BRANCH.phoneDisplay}
          </a>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-5">
          <h2 className="text-sm font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "ক্লিনিকে আসার আগে" : "What to Bring"}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
            {lang === "bn"
              ? "পূর্ববর্তী ডেন্টাল এক্স-রে, প্রেসক্রিপশন বা চলমান ওষুধের তালিকা থাকলে সাথে আনুন।"
              : "Carry any previous dental X-rays, prescriptions, or list of ongoing medications for a thorough evaluation."}
          </p>
        </div>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-5">
          <h2 className="text-sm font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "ঠিকানা ও অবস্থান" : "Clinic Location"}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
            {DEFAULT_BRANCH.addressLine1}, {DEFAULT_BRANCH.addressLine2},{" "}
            {DEFAULT_BRANCH.cityStatePin}
          </p>
          <a
            href={DEFAULT_BRANCH.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-xs font-bold text-[var(--color-teal-700)] underline"
          >
            {lang === "bn" ? "Google Maps-এ খুলুন" : "Open in Google Maps"} &rarr;
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="container-page py-14 text-sm text-[var(--color-muted)]">
          Loading appointment scheduler...
        </div>
      }
    >
      <BookPageContent />
    </Suspense>
  );
}
