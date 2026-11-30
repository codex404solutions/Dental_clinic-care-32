"use client";

import React from "react";
import Link from "next/link";
import { DEFAULT_BRANCH } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

export default function PatientInformationPage() {
  const { lang } = useLanguage();

  return (
    <div className="container-page py-12">
      <div className="max-w-3xl space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
            {lang === "bn" ? "রোগীর তথ্য" : "Patient Information"}
          </h1>
          <p className="mt-3 text-base text-[var(--color-ink)]">
            {lang === "bn"
              ? "কেয়ার ৩২ ডেন্টাল ক্লিনিক অ্যান্ড ইমপ্ল্যান্ট সেন্টার (চিংড়িঘাটা শাখা)-এর ফি নীতি, রোগীর অধিকার এবং অভিযোগ নিষ্পত্তি সংক্রান্ত তথ্য।"
              : "Guidance on consultation fees, patient rights, clinic registration disclosures, and grievance contact for CARE 32 Dental Clinic & Implant Centre (Chingrighata branch)."}
          </p>
        </div>

        <section className="rounded-xl border border-[var(--color-border)] bg-white p-6">
          <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "ফি ও চিকিৎসার খরচ" : "Consultation & Treatment Fees"}
          </h2>
          <p className="mt-2.5 text-sm text-[var(--color-ink)]">
            {lang === "bn"
              ? "আইটেম অনুযায়ী বিস্তারিত ফি তালিকা ক্লিনিক কর্তৃপক্ষের অনুমোদনের পর প্রকাশ করা হবে। চিকিৎসার খরচ দাঁতের অবস্থা ও পরীক্ষার ফলাফলের ওপর নির্ভর করে এবং যেকোনো চিকিৎসা শুরুর আগে রোগীকে জানানো হয়।"
              : "An item-wise public fee schedule is pending owner confirmation. Because dental care depends on clinical findings, exact treatment costs are explained clearly after an individual examination and before any procedure begins."}
          </p>
        </section>

        <section className="rounded-xl border border-[var(--color-border)] bg-white p-6">
          <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "রোগীর অধিকার ও সম্মতি" : "Patient Rights & Informed Consent"}
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-[var(--color-ink)]">
            <li>
              {lang === "bn"
                ? "আপনার দাঁতের অবস্থা, সম্ভাব্য চিকিৎসা বিকল্প, ঝুঁকি এবং খরচ সম্পর্কে সহজ ভাষায় জানার অধিকার আপনার রয়েছে।"
                : "You have the right to a clear explanation of your oral examination, treatment alternatives, risks, and expected costs."}
            </li>
            <li>
              {lang === "bn"
                ? "কোনো চিকিৎসা শুরুর আগে আপনার সম্মতি নেওয়া হয়।"
                : "No procedure is undertaken without your informed consent."}
            </li>
            <li>
              {lang === "bn"
                ? "এই ওয়েবসাইটের তথ্য ইংরেজি ও বাংলা — উভয় ভাষাতেই উপলব্ধ।"
                : "Clinic information is provided in both English and Bengali for accessibility."}
            </li>
          </ul>
        </section>

        <section
          id="grievance"
          className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-6"
        >
          <h2 className="text-xl font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "অভিযোগ ও মতামত যোগাযোগ" : "Grievance & Feedback Contact"}
          </h2>
          <p className="mt-2.5 text-sm text-[var(--color-ink)]">
            {lang === "bn"
              ? "ক্লিনিক সেবা সংক্রান্ত কোনো মতামত বা অভিযোগ থাকলে অনুগ্রহ করে সরাসরি চিংড়িঘাটা শাখার রিসেপশনে যোগাযোগ করুন অথবা নিচের নম্বরে ফোন করুন:"
              : "If you have feedback or a concern about clinic services, please speak with the Chingrighata clinic reception in person or call:"}
          </p>
          <p className="mt-3 text-sm font-bold text-[var(--color-teal-700)]">
            <a href={DEFAULT_BRANCH.phoneHref} className="underline">
              {DEFAULT_BRANCH.phoneDisplay}
            </a>
          </p>
          <p className="mt-2 text-xs text-[var(--color-muted)]">
            {DEFAULT_BRANCH.addressLine1}, {DEFAULT_BRANCH.addressLine2},{" "}
            {DEFAULT_BRANCH.cityStatePin}
          </p>
        </section>

        <div className="flex flex-wrap gap-4 text-sm font-semibold">
          <Link href="/privacy" className="text-[var(--color-teal-700)] underline">
            {lang === "bn" ? "গোপনীয়তা নীতি" : "Privacy Notice"}
          </Link>
          <Link href="/disclaimer" className="text-[var(--color-teal-700)] underline">
            {lang === "bn" ? "ওয়েবসাইট ডিসক্লেইমার" : "Website Disclaimer"}
          </Link>
        </div>
      </div>
    </div>
  );
}
