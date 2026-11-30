"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DEFAULT_BRANCH } from "@/data/clinic";

const FAQ_ITEMS = [
  {
    q: {
      en: "Where is CARE 32 Chingrighata located and how can I reach it?",
      bn: "কেয়ার ৩২ চিংড়িঘাটা শাখা কোথায় অবস্থিত এবং কীভাবে আসব?",
    },
    a: {
      en: `Our Chingrighata clinic is at ${DEFAULT_BRANCH.addressLine1}, ${DEFAULT_BRANCH.addressLine2}, ${DEFAULT_BRANCH.cityStatePin}. You can tap "View directions" on any page to open the location in Google Maps.`,
      bn: `আমাদের চিংড়িঘাটা ক্লিনিক ${DEFAULT_BRANCH.addressLine1}, ${DEFAULT_BRANCH.addressLine2}, ${DEFAULT_BRANCH.cityStatePin}-এ অবস্থিত। যেকোনো পেজ থেকে "মানচিত্রে দেখুন" বাটনে ক্লিক করে গুগল ম্যাপে অবস্থান দেখতে পারেন।`,
    },
  },
  {
    q: {
      en: "What are the clinic hours?",
      bn: "ক্লিনিক খোলা থাকার সময় কী?",
    },
    a: {
      en: "Evening hours are Monday to Saturday, 6:00 PM – 9:00 PM (Sunday closed). Please call +91 90513 99960 to confirm morning session availability or holiday schedules.",
      bn: "সোম থেকে শনিবার সন্ধ্যা ৬:০০ – রাত ৯:০০ পর্যন্ত ক্লিনিক খোলা থাকে (রবিবার বন্ধ)। সকালের সেশন বা ছুটির দিনের সময় জানতে অনুগ্রহ করে +91 90513 99960 নম্বরে ফোন করুন।",
    },
  },
  {
    q: {
      en: "Does submitting a callback request confirm my appointment?",
      bn: "কলব্যাক অনুরোধ পাঠালে কি আমার অ্যাপয়েন্টমেন্ট নিশ্চিত হয়?",
    },
    a: {
      en: "No. Submitting a callback request sends an enquiry to our reception. Clinic staff will call you back to confirm practitioner availability and timing.",
      bn: "না। কলব্যাক অনুরোধ পাঠানো একটি প্রাথমিক অনুসন্ধান মাত্র। চিকিৎসকের সময়সূচি নিশ্চিত করতে ক্লিনিকের কর্মীরা আপনাকে ফোন করবেন।",
    },
  },
  {
    q: {
      en: "How are consultation and treatment fees determined?",
      bn: "পরামর্শ ও চিকিৎসার ফি কীভাবে নির্ধারিত হয়?",
    },
    a: {
      en: "Fees depend on the clinical findings during an in-person dental examination. Your dentist will explain suitable options and expected charges before any procedure begins.",
      bn: "চিকিৎসার খরচ সরাসরি দাঁতের পরীক্ষার ফলাফলের ওপর নির্ভর করে। যেকোনো চিকিৎসা শুরুর আগে চিকিৎসক আপনাকে বিকল্প ও সম্ভাব্য খরচ সম্পর্কে স্পষ্টভাবে জানাবেন।",
    },
  },
];

export function ClinicFaq() {
  const { lang, t } = useLanguage();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {FAQ_ITEMS.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q.en}
            className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white transition-colors hover:border-[var(--color-navy-700)]"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="text-sm font-bold text-[var(--color-navy-900)] sm:text-base">
                {t(item.q)}
              </span>
              <span
                aria-hidden="true"
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-border)] text-sm font-bold text-[var(--color-teal-700)] transition-transform duration-200 ${
                  isOpen ? "rotate-45 bg-[var(--color-teal-100)]" : "bg-[var(--color-sky-50)]"
                }`}
              >
                +
              </span>
            </button>
            {isOpen && (
              <div className="border-t border-[var(--color-border)] bg-[var(--color-sky-50)]/60 px-5 py-4 text-sm leading-relaxed text-[var(--color-ink)]">
                {t(item.a)}
              </div>
            )}
          </div>
        );
      })}
      <p className="pt-2 text-xs text-[var(--color-muted)]">
        {lang === "bn"
          ? "আরও কোনো প্রশ্ন থাকলে +91 90513 99960 নম্বরে ফোন করুন।"
          : "Have another question? Call +91 90513 99960 during clinic hours."}
      </p>
    </div>
  );
}
