"use client";

import React from "react";
import { CLINIC_PROFILE, DEFAULT_BRANCH } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

export default function DisclaimerPage() {
  const { lang } = useLanguage();

  return (
    <div className="container-page py-12">
      <article className="max-w-3xl space-y-5">
        <h1 className="text-3xl font-bold text-[var(--color-navy-900)] sm:text-4xl">
          {lang === "bn" ? "ওয়েবসাইট ডিসক্লেইমার" : "Website Disclaimer"}
        </h1>
        <p className="text-sm text-[var(--color-muted)]">{CLINIC_PROFILE.name}</p>

        <div className="space-y-4 text-sm text-[var(--color-ink)]">
          <p>
            {lang === "bn"
              ? "এই ওয়েবসাইটে প্রদত্ত সমস্ত তথ্য শুধুমাত্র সাধারণ রোগী-শিক্ষা ও ক্লিনিকের পরিচিতির জন্য। এটি কোনোভাবেই ব্যক্তিগত দন্ত পরীক্ষা বা চিকিৎসকের পরামর্শের বিকল্প নয়।"
              : "All content on this website is provided for general patient information only and does not constitute dental diagnosis, clinical advice, or a treatment plan."}
          </p>
          <p>
            {lang === "bn"
              ? "যেকোনো চিকিৎসার উপযুক্ততা, বিকল্প, ঝুঁকি এবং খরচ ক্লিনিকে সরাসরি দাঁতের পরীক্ষার পর চিকিৎসক কর্তৃক নির্ধারিত হয়।"
              : "Treatment suitability, alternatives, risks, and fees can only be determined after an in-person clinical examination by a qualified dentist."}
          </p>
          <p>
            {lang === "bn"
              ? "এই ওয়েবসাইটে কলব্যাক অনুরোধ পাঠানো মানেই নিশ্চিত অ্যাপয়েন্টমেন্ট নয়। সময়সূচি নিশ্চিত করতে ক্লিনিকের সাথে ফোনে কথা বলুন:"
              : "Submitting a callback enquiry does not guarantee an appointment. Please confirm timings with clinic staff at:"}{" "}
            <a href={DEFAULT_BRANCH.phoneHref} className="font-semibold text-[var(--color-teal-700)] underline">
              {DEFAULT_BRANCH.phoneDisplay}
            </a>
            .
          </p>
        </div>
      </article>
    </div>
  );
}
