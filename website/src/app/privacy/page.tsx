"use client";

import React from "react";
import { CLINIC_PROFILE, DEFAULT_BRANCH } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

export default function PrivacyPage() {
  const { lang } = useLanguage();

  return (
    <div className="container-page py-12">
      <article className="max-w-3xl space-y-5">
        <h1 className="text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
          {lang === "bn" ? "গোপনীয়তা নীতি" : "Privacy Notice"}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">
          {CLINIC_PROFILE.name} &bull; {DEFAULT_BRANCH.cityStatePin}
        </p>

        <section className="space-y-3 text-sm text-[var(--color-ink)]">
          <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "আমরা কী তথ্য সংগ্রহ করি" : "What Information We Collect"}
          </h2>
          <p>
            {lang === "bn"
              ? "এই ওয়েবসাইটটি সাধারণ ক্লিনিক তথ্য প্রদানের জন্য তৈরি। আপনি যদি ঐচ্ছিক কলব্যাক ফর্ম ব্যবহার করেন, তবে আমরা শুধুমাত্র আপনার নাম, ফোন নম্বর এবং কল করার সুবিধাজনক সময় সংগ্রহ করি।"
              : "This website is an informational clinic website. If you choose to submit the optional callback request form, we collect only your name, phone number, and preferred callback window."}
          </p>
          <p>
            {lang === "bn"
              ? "আমরা এই ওয়েবসাইটের মাধ্যমে কোনো স্বাস্থ্য তথ্য, রোগের লক্ষণ, প্রেসক্রিপশন বা এক্স-রে সংগ্রহ করি না।"
              : "We do not collect medical history, symptoms, prescriptions, radiographs, or clinical records through this website."}
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--color-ink)]">
          <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "তথ্যের ব্যবহার ও সংরক্ষণ" : "Use & Minimisation"}
          </h2>
          <p>
            {lang === "bn"
              ? "আপনার দেওয়া নাম ও ফোন নম্বর শুধুমাত্র ক্লিনিক থেকে আপনার অনুরোধ করা কলব্যাক করার জন্য ব্যবহৃত হয় এবং কোনো বিজ্ঞাপন বা তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।"
              : "Contact details submitted via the callback form are used strictly to return your call and are never sold or shared with third-party advertisers."}
          </p>
        </section>

        <section className="space-y-3 text-sm text-[var(--color-ink)]">
          <h2 className="text-lg font-bold text-[var(--color-navy-900)]">
            {lang === "bn" ? "যোগাযোগ" : "Contact"}
          </h2>
          <p>
            {lang === "bn" ? "গোপনীয়তা সংক্রান্ত প্রশ্নের জন্য ফোন করুন:" : "For privacy questions, call:"}{" "}
            <a href={DEFAULT_BRANCH.phoneHref} className="font-semibold text-[var(--color-teal-700)] underline">
              {DEFAULT_BRANCH.phoneDisplay}
            </a>
          </p>
        </section>
      </article>
    </div>
  );
}
