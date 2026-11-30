"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CLINIC_PROFILE, CLINICIANS, DEFAULT_BRANCH, SERVICES } from "@/data/clinic";
import { UI_STRINGS } from "@/data/translations";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "@/components/Reveal";
import { Interactive3DTooth } from "@/components/Interactive3DTooth";
import { TreatmentSlider } from "@/components/TreatmentSlider";
import { ClinicFaq } from "@/components/ClinicFaq";
import { AppointmentBooking } from "@/components/AppointmentBooking";

const SERVICE_IMAGES: Record<string, string> = {
  "dental-examination": "/images/clinic-interior.jpg",
  "preventive-care": "/images/preventive-care-3d.jpg",
  "restorative-fillings": "/images/smile-care.jpg",
  "root-canal-care": "/images/sterilization-tech.jpg",
  "crowns-and-bridges": "/images/hero-dental-3d.jpg",
  "dental-implants": "/images/implant-care-3d.jpg",
};

const DOCTOR_IMAGES: Record<string, string> = {
  "dr-neha-roy": "/images/doctor-neha.jpg",
  "dr-prakash-mishra": "/images/doctor-prakash.jpg",
};

const PILLAR_STYLES = [
  {
    badge: "bg-teal-100 text-teal-800 border-teal-200",
    border: "border-t-4 border-t-teal-500",
  },
  {
    badge: "bg-cyan-100 text-cyan-800 border-cyan-200",
    border: "border-t-4 border-t-cyan-500",
  },
  {
    badge: "bg-amber-100 text-amber-800 border-amber-200",
    border: "border-t-4 border-t-amber-500",
  },
  {
    badge: "bg-emerald-100 text-emerald-800 border-emerald-200",
    border: "border-t-4 border-t-emerald-500",
  },
];

export default function HomePage() {
  const { lang, t } = useLanguage();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: CLINIC_PROFILE.name,
    url: CLINIC_PROFILE.siteUrl,
    telephone: "+919051399960",
    address: {
      "@type": "PostalAddress",
      streetAddress: `${DEFAULT_BRANCH.addressLine1}, ${DEFAULT_BRANCH.addressLine2}`,
      addressLocality: "Chingrighata, Kolkata",
      addressRegion: "WB",
      postalCode: "700010",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "18:00",
        closes: "21:00",
      },
    ],
  };

  const carePillars = [
    {
      tag: { en: "Hygiene", bn: "পরিচ্ছন্নতা" },
      title: {
        en: "Sterilized Clinical Setup",
        bn: "জীবাণুমুক্ত ক্লিনিক্যাল পরিবেশ",
      },
      desc: {
        en: "Autoclave sterilization and clean operatory hygiene before every patient visit.",
        bn: "প্রতিটি রোগীর ভিজিটের আগে যন্ত্রপাতি জীবাণুমুক্তকরণ ও পরিচ্ছন্নতা।",
      },
    },
    {
      tag: { en: "Scheduling", bn: "সময়সূচি" },
      title: {
        en: "Instant Online Slot Booking",
        bn: "তাৎক্ষণিক অনলাইন স্লট বুকিং",
      },
      desc: {
        en: "Pick your treatment, dentist, and evening time slot with an instant reference ID.",
        bn: "চিকিৎসা, চিকিৎসক এবং সন্ধ্যার সময় বেছে নিয়ে তাৎক্ষণিক রেফারেন্স পান।",
      },
    },
    {
      tag: { en: "Clarity", bn: "স্বচ্ছতা" },
      title: {
        en: "Transparent Fee Discussion",
        bn: "স্বচ্ছ ফি ও খরচ আলোচনা",
      },
      desc: {
        en: "Clear options and estimated charges are explained after your oral examination.",
        bn: "দাঁতের পরীক্ষার পর সম্ভাব্য খরচ ও বিকল্পগুলো স্পষ্টভাবে জানানো হয়।",
      },
    },
    {
      tag: { en: "Bilingual", bn: "দ্বিভাষিক" },
      title: {
        en: "English & বাংলা Support",
        bn: "ইংরেজি ও বাংলায় সহজ সহায়তা",
      },
      desc: {
        en: "Guidance, booking, and practitioner explanations in both English and Bengali.",
        bn: "ইংরেজি ও বাংলা—উভয় ভাষায় তথ্য, ফর্ম ও পরামর্শের সুবিধা।",
      },
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Modern Mesh Hero with Bento Photo Collage */}
      <section className="hero-mesh border-b border-[var(--color-border)] py-10 md:py-16">
        <div className="container-page grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-white/90 px-4 py-1.5 text-xs font-bold text-teal-800 shadow-xs backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              {t(UI_STRINGS.hero.badge)}
            </span>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[var(--color-navy-900)] sm:text-4xl lg:text-[46px]">
              {lang === "bn" ? (
                t(UI_STRINGS.hero.headline)
              ) : (
                <>
                  Gentle, Modern{" "}
                  <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                    Dental &amp; Implant Care
                  </span>{" "}
                  in Chingrighata
                </>
              )}
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-navy-700)] sm:text-lg">
              {t(UI_STRINGS.hero.supporting)}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#book-appointment"
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-teal-600 to-cyan-600 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-teal-600/20 transition-all hover:-translate-y-0.5 hover:from-teal-700 hover:to-cyan-700"
              >
                {t(UI_STRINGS.hero.bookAction)}
              </a>
              <a
                href={DEFAULT_BRANCH.phoneHref}
                className="inline-flex items-center justify-center rounded-xl border border-[var(--color-navy-900)] bg-white px-5 py-3.5 text-sm font-bold text-[var(--color-navy-900)] shadow-xs transition-all hover:-translate-y-0.5 hover:bg-slate-50"
              >
                {t(UI_STRINGS.hero.callAction)} ({DEFAULT_BRANCH.phoneDisplay})
              </a>
              <a
                href={DEFAULT_BRANCH.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl border border-cyan-200 bg-white/80 px-4 py-3.5 text-sm font-semibold text-teal-800 transition-colors hover:bg-white"
              >
                {t(UI_STRINGS.hero.directionsAction)}
              </a>
            </div>

            {/* Colorful Quick Info Strip */}
            <dl className="mt-8 grid gap-3 rounded-2xl border border-white bg-white/90 p-4 text-xs shadow-sm backdrop-blur sm:grid-cols-3">
              <div className="rounded-xl bg-teal-50/80 p-3">
                <dt className="font-bold uppercase tracking-wider text-teal-700">
                  {t(UI_STRINGS.quickInfo.phoneLabel)}
                </dt>
                <dd className="mt-1">
                  <a
                    href={DEFAULT_BRANCH.phoneHref}
                    className="text-sm font-extrabold text-[var(--color-navy-900)] underline-offset-2 hover:underline"
                  >
                    {DEFAULT_BRANCH.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="rounded-xl bg-cyan-50/80 p-3">
                <dt className="font-bold uppercase tracking-wider text-cyan-700">
                  {t(UI_STRINGS.quickInfo.hoursLabel)}
                </dt>
                <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                  {t(UI_STRINGS.quickInfo.eveningSummary)}
                </dd>
              </div>
              <div className="rounded-xl bg-amber-50/80 p-3">
                <dt className="font-bold uppercase tracking-wider text-amber-700">
                  {t(UI_STRINGS.quickInfo.addressLabel)}
                </dt>
                <dd className="mt-1 font-semibold text-[var(--color-navy-900)]">
                  {DEFAULT_BRANCH.addressLine1}, Chingrighata
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Multi-Photo Bento Showcase */}
          <div className="lg:col-span-6">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="relative col-span-full aspect-[16/10] overflow-hidden rounded-2xl border-2 border-white bg-white shadow-lg">
                <Image
                  src="/images/clinic-interior.jpg"
                  alt="Modern CARE 32 dental operatory room in Chingrighata"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent p-4 text-white">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      {t(DEFAULT_BRANCH.locality)}
                    </p>
                    <p className="text-sm font-bold">{t(DEFAULT_BRANCH.name)}</p>
                  </div>
                  <a
                    href="#book-appointment"
                    className="rounded-full bg-teal-500 px-3.5 py-1.5 text-xs font-bold text-white shadow transition-colors hover:bg-teal-400"
                  >
                    {lang === "bn" ? "স্লট বুক করুন →" : "Evening Slots Open →"}
                  </a>
                </div>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md">
                <Image
                  src="/images/smile-care.jpg"
                  alt="Healthy natural smile care at CARE 32"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 text-white">
                  <p className="text-xs font-bold">
                    {lang === "bn" ? "স্বচ্ছ ও যত্নশীল চিকিৎসা" : "Patient-First Comfort"}
                  </p>
                </div>
              </div>

              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border-2 border-white bg-white shadow-md">
                <Image
                  src="/images/sterilization-tech.jpg"
                  alt="Sterilized dental instruments and digital scanner"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-3 text-white">
                  <p className="text-xs font-bold">
                    {lang === "bn" ? "আধুনিক জীবাণুমুক্ত যন্ত্র" : "Autoclave & Digital Care"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Colorful 4-Pillar Care Standards */}
      <section className="border-b border-[var(--color-border)] bg-white py-10">
        <div className="container-page grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {carePillars.map((pillar, idx) => {
            const style = PILLAR_STYLES[idx % PILLAR_STYLES.length];
            return (
              <div
                key={pillar.title.en}
                className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${style.border}`}
              >
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${style.badge}`}
                >
                  {t(pillar.tag)}
                </span>
                <h2 className="mt-3 text-base font-bold text-[var(--color-navy-900)]">
                  {t(pillar.title)}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-muted)]">
                  {t(pillar.desc)}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Dark Navy Showcase Online Appointment Booking Section */}
      <section id="book-appointment" className="booking-mesh scroll-mt-24 py-14 md:py-20">
        <div className="container-page">
          <div className="mb-8 flex flex-col justify-between gap-4 text-white sm:flex-row sm:items-end">
            <div>
              <span className="inline-block rounded-full bg-cyan-500/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                {lang === "bn" ? "তাৎক্ষণিক সময়সূচি" : "Instant Scheduling"}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-white sm:text-3xl">
                {lang === "bn"
                  ? "অনলাইনে আপনার ডেন্টাল অ্যাপয়েন্টমেন্ট বুক করুন"
                  : "Book Your Dental Visit Online"}
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-300">
              {lang === "bn"
                ? "সোম–শনি সন্ধ্যা ৬:০০ থেকে রাত ৯:০০ পর্যন্ত পছন্দের স্লট বেছে নিন।"
                : "Select your consultation, preferred doctor, and evening time slot with instant reference ID."}
            </p>
          </div>
          <Reveal>
            <AppointmentBooking />
          </Reveal>
        </div>
      </section>

      {/* Photo-Rich Dental Services Grid + Slider */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-sky-50)] py-14 md:py-18">
        <div className="container-page">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {lang === "bn" ? "আমাদের বিশেষায়িত সেবা" : "Comprehensive Care"}
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[var(--color-navy-900)] sm:text-3xl">
                  {t(UI_STRINGS.sections.treatmentsHeading)}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {t(UI_STRINGS.sections.treatmentsLead)}
                </p>
              </div>
              <Link
                href="/treatments"
                className="inline-flex items-center rounded-lg bg-white px-4 py-2 text-sm font-bold text-teal-700 shadow-xs ring-1 ring-teal-200 transition-colors hover:bg-teal-50"
              >
                {t(UI_STRINGS.sections.viewAllTreatments)} &rarr;
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={80} className="mt-7">
            <TreatmentSlider />
          </Reveal>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.slug} delayMs={idx * 50}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-teal-400 hover:shadow-lg">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <Image
                      src={SERVICE_IMAGES[service.slug] || "/images/hero-dental-3d.jpg"}
                      alt={t(service.title)}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold text-[var(--color-navy-900)] shadow-xs backdrop-blur">
                      0{idx + 1} &bull; CARE 32
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="text-lg font-bold text-[var(--color-navy-900)]">
                        {t(service.title)}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-muted)]">
                        {t(service.shortDescription)}
                      </p>
                    </div>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
                      <Link
                        href={`/book?service=${service.slug}`}
                        className="rounded-lg bg-gradient-to-r from-teal-600 to-cyan-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs transition-all hover:from-teal-700 hover:to-cyan-700"
                      >
                        {lang === "bn" ? "বুক করুন" : "Book Consultation"}
                      </Link>
                      <Link
                        href={`/treatments/${service.slug}`}
                        className="text-xs font-bold text-[var(--color-navy-700)] underline-offset-4 hover:text-teal-700 hover:underline"
                      >
                        {t(UI_STRINGS.sections.readService)} &rarr;
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Clinic Environment & Hygiene Visual Gallery */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-700">
              {lang === "bn" ? "ক্লিনিক পরিবেশ" : "Inside Our Chingrighata Clinic"}
            </span>
            <h2 className="mt-1 text-2xl font-extrabold text-[var(--color-navy-900)] sm:text-3xl">
              {lang === "bn"
                ? "আধুনিক সরঞ্জাম ও আরামদায়ক পরিবেশ"
                : "Modern Operatory, Digital Diagnostics & Calm Care"}
            </h2>
          </div>

          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {[
              {
                img: "/images/clinic-interior.jpg",
                badge: { en: "Operatory Suite", bn: "অপারেটরি কক্ষ" },
                title: {
                  en: "Ergonomic Treatment Room",
                  bn: "আরামদায়ক চিকিৎসা কক্ষ",
                },
                accent: "bg-teal-600",
              },
              {
                img: "/images/sterilization-tech.jpg",
                badge: { en: "Sterilization", bn: "জীবাণুমুক্তকরণ" },
                title: {
                  en: "Sealed Sterile Instruments & Scanner",
                  bn: "সিল করা জীবাণুমুক্ত যন্ত্র ও স্ক্যানার",
                },
                accent: "bg-cyan-600",
              },
              {
                img: "/images/hero-dental-3d.jpg",
                badge: { en: "Implant & Prosthetics", bn: "ইমপ্ল্যান্ট ও ক্রাউন" },
                title: {
                  en: "Precision Restorative Planning",
                  bn: "নিখুঁত দাঁত প্রতিস্থাপন পরিকল্পনা",
                },
                accent: "bg-amber-600",
              },
            ].map((card) => (
              <div
                key={card.title.en}
                className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
              >
                <Image
                  src={card.img}
                  alt={t(card.title)}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent p-5 flex flex-col justify-end text-white">
                  <span
                    className={`w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${card.accent}`}
                  >
                    {t(card.badge)}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white">{t(card.title)}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Care Explorer */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-sky-50)] py-12 md:py-16">
        <div className="container-page">
          <Reveal>
            <Interactive3DTooth />
          </Reveal>
        </div>
      </section>

      {/* Practitioners with Editorial Portraits & Patient Information */}
      <section className="bg-white py-14 md:py-16">
        <div className="container-page grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {lang === "bn" ? "আমাদের চিকিৎসক দল" : "Meet Your Dentists"}
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[var(--color-navy-900)]">
                  {t(UI_STRINGS.sections.doctorsHeading)}
                </h2>
                <p className="mt-2 text-sm text-[var(--color-muted)]">
                  {t(UI_STRINGS.sections.doctorsLead)}
                </p>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {CLINICIANS.map((doc) => (
                    <article
                      key={doc.id}
                      className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[var(--color-sky-50)] transition-all hover:border-teal-400 hover:shadow-md"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                        <Image
                          src={DOCTOR_IMAGES[doc.id] || "/images/doctor-neha.jpg"}
                          alt={t(doc.name)}
                          fill
                          sizes="(max-width: 640px) 100vw, 25vw"
                          className="object-cover object-top"
                        />
                      </div>
                      <div className="flex flex-1 flex-col justify-between p-4">
                        <div>
                          <h3 className="text-base font-bold text-[var(--color-navy-900)]">
                            {t(doc.name)}
                          </h3>
                          <p className="text-xs font-semibold text-teal-700">
                            {doc.qualification} &bull; {t(doc.role)}
                          </p>
                          <p className="mt-1.5 text-[11px] text-[var(--color-muted)]">
                            {t(doc.registrationNote)}
                          </p>
                        </div>
                        <Link
                          href={`/book?doctor=${doc.id}`}
                          className="mt-4 block rounded-lg bg-[var(--color-navy-900)] px-3.5 py-2 text-center text-xs font-bold text-white transition-colors hover:bg-teal-700"
                        >
                          {lang === "bn" ? "স্লট বুক করুন" : "Book with Doctor"}
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>

                <Link
                  href="/doctors"
                  className="mt-5 inline-flex text-sm font-bold text-teal-700 underline-offset-4 hover:underline"
                >
                  {t(UI_STRINGS.sections.viewDoctors)} &rarr;
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delayMs={100}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-cyan-200 bg-gradient-to-br from-sky-50 via-white to-teal-50 p-6 shadow-xs">
                <div>
                  <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    {lang === "bn" ? "রোগীর স্বচ্ছতা" : "Patient Transparency"}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold text-[var(--color-navy-900)]">
                    {t(UI_STRINGS.sections.patientInfoHeading)}
                  </h2>
                  <p className="mt-2 text-sm text-[var(--color-ink)]">
                    {t(UI_STRINGS.sections.patientInfoLead)}
                  </p>

                  <ul className="mt-5 space-y-3 text-sm text-[var(--color-navy-700)]">
                    <li className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                      <strong className="text-[var(--color-navy-900)]">
                        {lang === "bn" ? "ফি ও খরচ:" : "Fees & Estimates:"}
                      </strong>{" "}
                      {lang === "bn"
                        ? "সমস্ত চিকিৎসা ফি ব্যক্তিগত পরীক্ষার পর রোগীর সাথে আলোচনা করে নির্ধারণ করা হয়।"
                        : "Consultation and treatment charges are explained clearly after clinical examination."}
                    </li>
                    <li className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                      <strong className="text-[var(--color-navy-900)]">
                        {lang === "bn" ? "দ্বিভাষিক তথ্য:" : "Bilingual Access:"}
                      </strong>{" "}
                      {lang === "bn"
                        ? "রোগীর সুবিধার জন্য এই ওয়েবসাইটের তথ্য ইংরেজি ও বাংলায় উপলব্ধ।"
                        : "Clinic information is available in both English and Bengali."}
                    </li>
                    <li className="rounded-xl border border-slate-200 bg-white p-3.5 shadow-2xs">
                      <strong className="text-[var(--color-navy-900)]">
                        {lang === "bn" ? "শাখা স্পষ্টতা:" : "Branch Clarity:"}
                      </strong>{" "}
                      {lang === "bn"
                        ? "এখানে প্রদত্ত ঠিকানা, সময় ও ফোন নম্বর শুধুমাত্র চিংড়িঘাটা শাখার।"
                        : "All hours, address, and contact details on this site belong strictly to Chingrighata."}
                    </li>
                  </ul>
                </div>

                <Link
                  href="/patient-information"
                  className="mt-6 inline-flex w-fit rounded-xl bg-[var(--color-navy-900)] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal-700"
                >
                  {t(UI_STRINGS.sections.viewPatientInfo)}
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 3-Step Visit Journey & FAQ */}
      <section className="border-t border-[var(--color-border)] bg-[var(--color-sky-50)] py-14 md:py-16">
        <div className="container-page space-y-12">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {lang === "bn" ? "আপনার ভিজিট প্রক্রিয়া" : "What to Expect"}
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-[var(--color-navy-900)] sm:text-3xl">
                {lang === "bn"
                  ? "সহজ ৩টি ধাপে আপনার ক্লিনিক ভিজিট"
                  : "A Calm, Three-Step Clinic Visit"}
              </h2>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3">
              {[
                {
                  step: "01",
                  accent: "bg-teal-600 text-white",
                  title: {
                    en: "Book Online or Call",
                    bn: "অনলাইন বুকিং বা ফোন",
                  },
                  body: {
                    en: "Reserve your preferred evening slot online or call +91 90513 99960 to confirm availability.",
                    bn: "অনলাইনে সন্ধ্যার স্লট বুক করুন অথবা সময়সূচি জানতে +91 90513 99960 নম্বরে ফোন করুন।",
                  },
                },
                {
                  step: "02",
                  accent: "bg-cyan-600 text-white",
                  title: {
                    en: "In-Person Oral Examination",
                    bn: "সরাসরি দাঁতের পরীক্ষা",
                  },
                  body: {
                    en: "Your dentist examines your teeth and gums and listens to your concerns in plain language.",
                    bn: "চিকিৎসক আপনার দাঁত ও মাড়ি পরীক্ষা করে আপনার সমস্যা মনোযোগ দিয়ে শোনেন।",
                  },
                },
                {
                  step: "03",
                  accent: "bg-amber-500 text-white",
                  title: {
                    en: "Clear Options & Fee Discussion",
                    bn: "বিকল্প ও ফি আলোচনা",
                  },
                  body: {
                    en: "Suitable treatment options, timelines, and expected charges are explained before you decide.",
                    bn: "সিদ্ধান্ত নেওয়ার আগে উপযুক্ত চিকিৎসা বিকল্প, সময় এবং সম্ভাব্য খরচ স্পষ্টভাবে জানানো হয়।",
                  },
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <span
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-xl text-xs font-extrabold shadow-xs ${item.accent}`}
                  >
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[var(--color-navy-900)]">
                    {t(item.title)}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">{t(item.body)}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <div className="max-w-3xl">
              <h2 className="text-2xl font-extrabold text-[var(--color-navy-900)]">
                {lang === "bn" ? "সচরাচর জিজ্ঞাসিত প্রশ্ন" : "Frequently Asked Questions"}
              </h2>
              <div className="mt-5">
                <ClinicFaq />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
