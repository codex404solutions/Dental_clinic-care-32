"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CLINICIANS, DEFAULT_BRANCH, SERVICES } from "@/data/clinic";
import { useLanguage } from "@/context/LanguageContext";

const EVENING_SLOTS = [
  "06:00 PM",
  "06:30 PM",
  "07:00 PM",
  "07:30 PM",
  "08:00 PM",
  "08:30 PM",
] as const;

interface UpcomingDay {
  iso: string;
  weekday: string;
  dayNum: string;
  month: string;
  isSunday: boolean;
}

function formatIsoLocal(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function buildUpcomingDays(count = 10): UpcomingDay[] {
  const days: UpcomingDay[] = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (days.length < count) {
    const iso = formatIsoLocal(cursor);
    const isSunday = cursor.getDay() === 0;
    days.push({
      iso,
      weekday: cursor.toLocaleDateString("en-IN", { weekday: "short" }),
      dayNum: String(cursor.getDate()),
      month: cursor.toLocaleDateString("en-IN", { month: "short" }),
      isSunday,
    });
    cursor.setDate(cursor.getDate() + 1);
  }
  return days;
}

interface BookingConfirmation {
  referenceId: string;
  serviceSlug: string;
  doctorId: string;
  date: string;
  slot: string;
  visitType: "first-visit" | "follow-up";
  patientName: string;
  message: string;
}

interface AppointmentBookingProps {
  initialServiceSlug?: string;
  initialDoctorId?: string;
  compact?: boolean;
}

export function AppointmentBooking({
  initialServiceSlug,
  initialDoctorId,
  compact = false,
}: AppointmentBookingProps) {
  const { lang, t } = useLanguage();
  const upcomingDays = useMemo(() => buildUpcomingDays(10), []);
  const firstOpenDay = useMemo(
    () => upcomingDays.find((d) => !d.isSunday)?.iso || upcomingDays[0].iso,
    [upcomingDays]
  );

  const validInitialService = SERVICES.some((s) => s.slug === initialServiceSlug)
    ? (initialServiceSlug as string)
    : SERVICES[0].slug;
  const validInitialDoctor =
    initialDoctorId === "any" || CLINICIANS.some((c) => c.id === initialDoctorId)
      ? (initialDoctorId as string)
      : "any";

  const [serviceSlug, setServiceSlug] = useState(validInitialService);
  const [doctorId, setDoctorId] = useState(validInitialDoctor);
  const [selectedDate, setSelectedDate] = useState(firstOpenDay);
  const [selectedSlot, setSelectedSlot] = useState<string>(EVENING_SLOTS[0]);
  const [visitType, setVisitType] = useState<"first-visit" | "follow-up">("first-visit");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState("");

  const [bookedSlots, setBookedSlots] = useState<string[]>([]);
  const [isClosedDay, setIsClosedDay] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [confirmation, setConfirmation] = useState<BookingConfirmation | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchAvailability() {
      setLoadingSlots(true);
      try {
        const res = await fetch(
          `/api/appointments?date=${encodeURIComponent(selectedDate)}&doctorId=${encodeURIComponent(
            doctorId
          )}`
        );
        if (!res.ok) return;
        const data = await res.json();
        if (!active) return;
        const booked: string[] = Array.isArray(data.bookedSlots) ? data.bookedSlots : [];
        setBookedSlots(booked);
        setIsClosedDay(Boolean(data.closed));

        if (!data.closed && booked.includes(selectedSlot)) {
          const nextFree = EVENING_SLOTS.find((s) => !booked.includes(s));
          if (nextFree) setSelectedSlot(nextFree);
        }
      } catch {
        // Keep default slots usable even if network hiccups
      } finally {
        if (active) setLoadingSlots(false);
      }
    }
    fetchAvailability();
    return () => {
      active = false;
    };
  }, [selectedDate, doctorId, selectedSlot]);

  const selectedServiceObj = SERVICES.find((s) => s.slug === serviceSlug) || SERVICES[0];
  const selectedDoctorObj = CLINICIANS.find((c) => c.id === doctorId);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const res = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          serviceSlug,
          doctorId,
          date: selectedDate,
          slot: selectedSlot,
          visitType,
          consent,
          companyWebsite,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(
          data.error ||
            (lang === "bn"
              ? "অ্যাপয়েন্টমেন্ট বুক করা যায়নি। অনুগ্রহ করে ক্লিনিকে ফোন করুন।"
              : "Could not complete booking. Please call +91 90513 99960.")
        );
        return;
      }

      setStatus("success");
      setConfirmation({
        referenceId: data.appointment.referenceId,
        serviceSlug: data.appointment.serviceSlug,
        doctorId: data.appointment.doctorId,
        date: data.appointment.date,
        slot: data.appointment.slot,
        visitType: data.appointment.visitType,
        patientName: name.trim(),
        message: data.message,
      });
      setBookedSlots((prev) => [...prev, data.appointment.slot]);
    } catch {
      setStatus("error");
      setErrorMessage(
        lang === "bn"
          ? "নেটওয়ার্ক ত্রুটি। অনুগ্রহ করে সরাসরি +91 90513 99960 নম্বরে ফোন করুন।"
          : "Network error. Please call +91 90513 99960 directly."
      );
    }
  }

  function resetBooking() {
    setConfirmation(null);
    setStatus("idle");
    setErrorMessage("");
    setName("");
    setPhone("");
    setConsent(false);
  }

  if (status === "success" && confirmation) {
    const confirmedService = SERVICES.find((s) => s.slug === confirmation.serviceSlug);
    const confirmedDoctor = CLINICIANS.find((c) => c.id === confirmation.doctorId);
    const doctorLabel = confirmedDoctor
      ? t(confirmedDoctor.name)
      : lang === "bn"
        ? "যেকোনো উপলব্ধ চিকিৎসক"
        : "Any Available Dentist";

    const whatsappText = encodeURIComponent(
      `Hello CARE 32 Dental Clinic, I booked an appointment online.\nRef: ${confirmation.referenceId}\nPatient: ${confirmation.patientName}\nService: ${
        confirmedService ? confirmedService.title.en : confirmation.serviceSlug
      }\nDoctor: ${confirmedDoctor ? confirmedDoctor.name.en : "Any Available Dentist"}\nDate: ${
        confirmation.date
      } at ${confirmation.slot}`
    );

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--color-border)] pb-5">
          <div className="flex items-start gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                {lang === "bn" ? "স্লট সংরক্ষিত হয়েছে" : "Appointment Slot Reserved"}
              </p>
              <h3 className="mt-1 text-xl font-bold text-[var(--color-navy-900)]">
                {lang === "bn"
                  ? `ধন্যবাদ, ${confirmation.patientName}`
                  : `Thank you, ${confirmation.patientName}`}
              </h3>
              <p className="mt-1 text-sm text-[var(--color-muted)]">
                {lang === "bn"
                  ? "আপনার অনুরোধটি চিংড়িঘাটা শাখায় পাঠানো হয়েছে। আমাদের রিসেপশন শীঘ্রই কল বা হোয়াটসঅ্যাপে নিশ্চিত করবে।"
                  : confirmation.message}
              </p>
            </div>
          </div>

          <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-sky-50)] px-3.5 py-2 text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {lang === "bn" ? "রেফারেন্স আইডি" : "Booking Reference"}
            </span>
            <span className="font-mono text-sm font-bold text-[var(--color-navy-900)]">
              {confirmation.referenceId}
            </span>
          </div>
        </div>

        <dl className="mt-5 grid gap-4 rounded-xl bg-[var(--color-sky-50)] p-4 text-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {lang === "bn" ? "তারিখ ও সময়" : "Date & Time"}
            </dt>
            <dd className="mt-1 font-bold text-[var(--color-navy-900)]">
              {confirmation.date} &bull; {confirmation.slot}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {lang === "bn" ? "চিকিৎসা সেবা" : "Consultation"}
            </dt>
            <dd className="mt-1 font-semibold text-[var(--color-ink)]">
              {confirmedService ? t(confirmedService.title) : confirmation.serviceSlug}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {lang === "bn" ? "চিকিৎসক" : "Practitioner"}
            </dt>
            <dd className="mt-1 font-semibold text-[var(--color-ink)]">{doctorLabel}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)]">
              {lang === "bn" ? "ক্লিনিক শাখা" : "Clinic Branch"}
            </dt>
            <dd className="mt-1 text-[var(--color-ink)]">
              {DEFAULT_BRANCH.addressLine1}, Chingrighata
            </dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={`https://wa.me/919051399960?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#128c7e] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0e7266]"
          >
            {lang === "bn" ? "হোয়াটসঅ্যাপে নিশ্চিত করুন" : "Send Details via WhatsApp"}
          </a>
          <a
            href={DEFAULT_BRANCH.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center rounded-lg border border-[var(--color-navy-900)] px-4 py-2.5 text-sm font-semibold text-[var(--color-navy-900)] transition-colors hover:bg-[var(--color-sky-50)]"
          >
            {lang === "bn" ? "ক্লিনিকের মানচিত্র দেখুন" : "Get Clinic Directions"}
          </a>
          <button
            type="button"
            onClick={resetBooking}
            className="ml-auto text-sm font-semibold text-[var(--color-teal-700)] underline-offset-4 hover:underline"
          >
            {lang === "bn" ? "আরেকটি অ্যাপয়েন্টমেন্ট নিন" : "Book another appointment"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 shadow-sm sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-5">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--color-teal-700)]">
            {lang === "bn"
              ? "অনলাইন অ্যাপয়েন্টমেন্ট বুকিং"
              : "Online Appointment Booking"}
          </p>
          <h2 className="mt-1 text-2xl font-bold text-[var(--color-navy-900)]">
            {lang === "bn"
              ? "আপনার সুবিধামতো স্লট বেছে নিন"
              : "Reserve Your Consultation Slot"}
          </h2>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-sky-50)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-navy-700)]">
          <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
          {lang === "bn"
            ? "চিংড়িঘাটা শাখা • সোম–শনি সন্ধ্যা ৬–৯"
            : "Chingrighata • Mon–Sat 6:00–9:00 PM"}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 grid gap-8 lg:grid-cols-12" noValidate>
        {/* Honeypot */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="apt-companyWebsite">Website</label>
          <input
            id="apt-companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        {/* Left Column: Service, Doctor, Date & Slot */}
        <div className="space-y-6 lg:col-span-7">
          {/* 1. Service & Doctor */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="apt-service"
                className="block text-xs font-bold uppercase tracking-wider text-[var(--color-navy-900)]"
              >
                {lang === "bn" ? "১. চিকিৎসা সেবা" : "1. Treatment / Consultation"}
              </label>
              <select
                id="apt-service"
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-sky-50)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-navy-900)]"
              >
                {SERVICES.map((svc) => (
                  <option key={svc.slug} value={svc.slug}>
                    {t(svc.title)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="apt-doctor"
                className="block text-xs font-bold uppercase tracking-wider text-[var(--color-navy-900)]"
              >
                {lang === "bn" ? "২. চিকিৎসক নির্বাচন" : "2. Preferred Practitioner"}
              </label>
              <select
                id="apt-doctor"
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-sky-50)] px-3.5 py-2.5 text-sm font-medium text-[var(--color-navy-900)]"
              >
                <option value="any">
                  {lang === "bn" ? "যেকোনো উপলব্ধ চিকিৎসক" : "Any Available Dentist"}
                </option>
                {CLINICIANS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {t(doc.name)} ({doc.qualification})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 2. Date Selector */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-navy-900)]">
                {lang === "bn" ? "৩. তারিখ নির্বাচন করুন" : "3. Select Date (Mon–Sat)"}
              </span>
              <span className="text-xs text-[var(--color-muted)]">
                {lang === "bn" ? "রবিবার বন্ধ" : "Sunday Closed"}
              </span>
            </div>

            <div className="mt-2.5 grid grid-cols-5 gap-2 sm:grid-cols-10">
              {upcomingDays.map((day) => {
                const isSelected = selectedDate === day.iso;
                return (
                  <button
                    key={day.iso}
                    type="button"
                    disabled={day.isSunday}
                    onClick={() => setSelectedDate(day.iso)}
                    aria-pressed={isSelected}
                    className={`flex flex-col items-center rounded-xl border px-2 py-2 text-center transition-all ${
                      day.isSunday
                        ? "cursor-not-allowed border-[var(--color-border)] bg-slate-100 text-slate-400 opacity-60"
                        : isSelected
                          ? "border-[var(--color-teal-600)] bg-[var(--color-teal-600)] text-white shadow-sm"
                          : "border-[var(--color-border)] bg-white text-[var(--color-navy-900)] hover:border-[var(--color-teal-600)] hover:bg-[var(--color-sky-50)]"
                    }`}
                  >
                    <span className="text-[10px] font-semibold uppercase">{day.weekday}</span>
                    <span className="mt-0.5 text-base font-bold leading-none">{day.dayNum}</span>
                    <span className="mt-0.5 text-[10px] opacity-80">{day.month}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Evening Slots */}
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-navy-900)]">
                {lang === "bn" ? "৪. সন্ধ্যার সময় স্লট" : "4. Evening Time Slot"}
              </span>
              {loadingSlots && (
                <span className="text-xs text-[var(--color-muted)]">
                  {lang === "bn" ? "স্লট যাচাই হচ্ছে..." : "Checking availability..."}
                </span>
              )}
            </div>

            {isClosedDay ? (
              <p className="mt-2.5 rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
                {lang === "bn"
                  ? "রবিবার ক্লিনিক বন্ধ থাকে। অনুগ্রহ করে সোম থেকে শনি নির্বাচন করুন।"
                  : "The clinic is closed on Sundays. Please pick Monday through Saturday."}
              </p>
            ) : (
              <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {EVENING_SLOTS.map((slot) => {
                  const isBooked = bookedSlots.includes(slot);
                  const isSelected = selectedSlot === slot && !isBooked;
                  return (
                    <button
                      key={slot}
                      type="button"
                      disabled={isBooked}
                      onClick={() => setSelectedSlot(slot)}
                      aria-pressed={isSelected}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-2.5 text-sm font-semibold transition-all ${
                        isBooked
                          ? "cursor-not-allowed border-[var(--color-border)] bg-slate-100 text-slate-400 line-through"
                          : isSelected
                            ? "border-[var(--color-navy-900)] bg-[var(--color-navy-900)] text-white shadow-sm"
                            : "border-[var(--color-border)] bg-white text-[var(--color-navy-900)] hover:border-[var(--color-teal-600)] hover:bg-[var(--color-sky-50)]"
                      }`}
                    >
                      <span>{slot}</span>
                      <span
                        className={`text-[10px] font-semibold uppercase ${
                          isBooked
                            ? "text-slate-400"
                            : isSelected
                              ? "text-[var(--color-teal-100)]"
                              : "text-emerald-700"
                        }`}
                      >
                        {isBooked
                          ? lang === "bn"
                            ? "বুকড"
                            : "Booked"
                          : lang === "bn"
                            ? "খালি"
                            : "Open"}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Patient Details & Summary */}
        <div className="flex flex-col justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-5 lg:col-span-5">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-[var(--color-navy-900)]">
              {lang === "bn" ? "৫. রোগীর তথ্য" : "5. Patient Details"}
            </h3>

            {/* Visit type */}
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setVisitType("first-visit")}
                aria-pressed={visitType === "first-visit"}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  visitType === "first-visit"
                    ? "border-[var(--color-teal-600)] bg-[var(--color-teal-100)] text-[var(--color-navy-900)]"
                    : "border-[var(--color-border)] bg-white text-[var(--color-muted)]"
                }`}
              >
                {lang === "bn" ? "প্রথম ভিজিট" : "First Visit"}
              </button>
              <button
                type="button"
                onClick={() => setVisitType("follow-up")}
                aria-pressed={visitType === "follow-up"}
                className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  visitType === "follow-up"
                    ? "border-[var(--color-teal-600)] bg-[var(--color-teal-100)] text-[var(--color-navy-900)]"
                    : "border-[var(--color-border)] bg-white text-[var(--color-muted)]"
                }`}
              >
                {lang === "bn" ? "ফলো-আপ" : "Follow-up Visit"}
              </button>
            </div>

            <div>
              <label
                htmlFor="apt-name"
                className="block text-xs font-semibold text-[var(--color-navy-900)]"
              >
                {lang === "bn" ? "রোগীর পূর্ণ নাম" : "Patient Full Name"}{" "}
                <span className="text-[var(--color-danger)]">*</span>
              </label>
              <input
                id="apt-name"
                type="text"
                required
                maxLength={100}
                placeholder={lang === "bn" ? "যেমন: অনির্বাণ সেন" : "e.g. Anirban Sen"}
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
              />
            </div>

            <div>
              <label
                htmlFor="apt-phone"
                className="block text-xs font-semibold text-[var(--color-navy-900)]"
              >
                {lang === "bn" ? "মোবাইল নম্বর" : "Mobile Number"}{" "}
                <span className="text-[var(--color-danger)]">*</span>
              </label>
              <input
                id="apt-phone"
                type="tel"
                required
                placeholder="+91 98XXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
              />
            </div>

            {/* Live summary strip */}
            {!compact && (
              <div className="rounded-lg border border-[var(--color-border)] bg-white p-3 text-xs text-[var(--color-navy-700)]">
                <p className="font-bold text-[var(--color-navy-900)]">
                  {t(selectedServiceObj.title)}
                </p>
                <p className="mt-1">
                  {selectedDoctorObj
                    ? t(selectedDoctorObj.name)
                    : lang === "bn"
                      ? "যেকোনো উপলব্ধ চিকিৎসক"
                      : "Any Available Dentist"}{" "}
                  &bull; {selectedDate} &bull; {selectedSlot}
                </p>
              </div>
            )}

            <div className="flex items-start gap-2.5">
              <input
                id="apt-consent"
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-[var(--color-border)] accent-[var(--color-teal-600)]"
              />
              <label htmlFor="apt-consent" className="text-xs leading-relaxed text-[var(--color-ink)]">
                {lang === "bn"
                  ? "আমি অ্যাপয়েন্টমেন্ট নিশ্চিত করার জন্য CARE 32-কে আমার নাম ও ফোন নম্বর ব্যবহারের সম্মতি দিচ্ছি।"
                  : "I consent to CARE 32 using my name and mobile number to confirm this appointment."}{" "}
                <Link
                  href="/privacy"
                  className="font-semibold text-[var(--color-teal-700)] underline"
                >
                  {lang === "bn" ? "গোপনীয়তা নীতি" : "Privacy Notice"}
                </Link>
              </label>
            </div>

            {status === "error" && errorMessage && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs font-medium text-[var(--color-danger)]"
              >
                {errorMessage}
              </div>
            )}
          </div>

          <button
            type="submit"
            disabled={status === "submitting" || isClosedDay}
            className="mt-5 w-full rounded-xl bg-[var(--color-teal-600)] px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:bg-[var(--color-teal-700)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "submitting"
              ? lang === "bn"
                ? "বুকিং সম্পন্ন হচ্ছে..."
                : "Confirming Slot..."
              : lang === "bn"
                ? "অ্যাপয়েন্টমেন্ট নিশ্চিত করুন"
                : "Confirm Appointment Slot"}
          </button>
        </div>
      </form>
    </div>
  );
}
