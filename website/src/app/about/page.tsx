"use client";

import React from "react";
import Link from "next/link";
import { CLINIC_PROFILE, DEFAULT_BRANCH } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="container-page py-12">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-teal-700)]">
          {t(DEFAULT_BRANCH.locality)}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
          {lang === "bn" ? "ক্লিনিক সম্পর্কে" : `About ${CLINIC_PROFILE.name}`}
        </h1>

        <div className="mt-6 space-y-4 text-base text-[var(--color-ink)]">
          <p>
            {lang === "bn"
              ? "কেয়ার ৩২ ডেন্টাল ক্লিনিক অ্যান্ড ইমপ্ল্যান্ট সেন্টার কলকাতার চিংড়িঘাটা এলাকায় অবস্থিত একটি দন্ত চিকিৎসা কেন্দ্র। আমাদের লক্ষ্য হলো রোগী ও পরিবারের জন্য পরিষ্কার, সহজবোধ্য এবং দায়িত্বশীল দাঁতের পরামর্শ ও চিকিৎসা সেবা প্রদান করা।"
              : "CARE 32 Dental Clinic & Implant Centre serves patients and families in Chingrighata, Kolkata. Our focus is on providing clear, patient-friendly dental consultations and clinical care in a calm and organised setting."}
          </p>
          <p>
            {lang === "bn"
              ? "প্রতিটি চিকিৎসার আগে দাঁতের অবস্থা পরীক্ষা করে রোগীকে সম্ভাব্য বিকল্প, সময়সীমা এবং খরচ সম্পর্কে স্পষ্ট ধারণা দেওয়া হয়।"
              : "Every treatment plan starts with an individual oral examination, followed by a straightforward explanation of options, suitability, and expected costs."}
          </p>
        </div>

        <div className="mt-8 rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-6">
          <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "চিংড়িঘাটা শাখার অবস্থান" : "Chingrighata Location"}
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink)]">
            {DEFAULT_BRANCH.addressLine1}, {DEFAULT_BRANCH.addressLine2},{" "}
            {DEFAULT_BRANCH.cityStatePin}
          </p>
          <p className="mt-2 text-sm">
            <a
              href={DEFAULT_BRANCH.phoneHref}
              className="font-semibold text-[var(--color-teal-700)] underline"
            >
              {DEFAULT_BRANCH.phoneDisplay}
            </a>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              href="/contact"
              className="rounded-lg bg-[var(--color-teal-600)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--color-teal-700)]"
            >
              {lang === "bn" ? "যোগাযোগ ও দিকনির্দেশনা" : "Contact & Directions"}
            </Link>
            <Link
              href="/doctors"
              className="rounded-lg border border-[var(--color-navy-900)] bg-white px-4 py-2 text-sm font-semibold text-[var(--color-navy-900)]"
            >
              {lang === "bn" ? "চিকিৎসকদের তথ্য" : "View Practitioners"}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
