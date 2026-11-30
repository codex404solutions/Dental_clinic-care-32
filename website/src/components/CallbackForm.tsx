"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export function CallbackForm() {
  const { lang } = useLanguage();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredWindow, setPreferredWindow] = useState("evening-early");
  const [consent, setConsent] = useState(false);
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  const copy = {
    heading:
      lang === "bn"
        ? "কলব্যাক অনুরোধ করুন (ঐচ্ছিক)"
        : "Request a Callback (Optional)",
    subtitle:
      lang === "bn"
        ? "এটি কোনো নিশ্চিত অ্যাপয়েন্টমেন্ট নয়। ক্লিনিকের কর্মীরা সময়সূচি জানাতে আপনাকে ফোন করবেন। অনুগ্রহ করে এখানে কোনো রোগের লক্ষণ বা চিকিৎসার তথ্য লিখবেন না।"
        : "Submitting a callback request does not confirm an appointment. Clinic staff will call you to confirm availability. Do not include symptoms, diagnosis, or medical history.",
    nameLabel: lang === "bn" ? "আপনার নাম" : "Your name",
    phoneLabel: lang === "bn" ? "ফোন নম্বর" : "Phone number",
    windowLabel:
      lang === "bn" ? "কল করার সুবিধাজনক সময়" : "Preferred callback window",
    consentLabel:
      lang === "bn"
        ? "আমি শুধু কলব্যাক করার উদ্দেশ্যে ক্লিনিককে আমার নাম ও ফোন নম্বর ব্যবহারের সম্মতি দিচ্ছি।"
        : "I consent to CARE 32 using my name and phone number solely to return my call.",
    privacyLink: lang === "bn" ? "গোপনীয়তা নীতি পড়ুন" : "Read Privacy Notice",
    submit: lang === "bn" ? "কলব্যাক অনুরোধ পাঠান" : "Send callback request",
    submitting: lang === "bn" ? "পাঠানো হচ্ছে..." : "Sending...",
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    setReferenceId("");

    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          preferredWindow,
          branch: "chingrighata",
          consent,
          companyWebsite,
        }),
      });
      const data = await res.json();

      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to submit your request.");
        return;
      }

      setStatus("success");
      setMessage(data.message);
      setReferenceId(data.referenceId || "");
      setName("");
      setPhone("");
      setConsent(false);
    } catch {
      setStatus("error");
      setMessage("Network error. Please call +91 90513 99960 directly.");
    }
  }

  return (
    <section
      aria-labelledby="callback-heading"
      className="rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-6"
    >
      <h2 id="callback-heading" className="text-xl font-bold text-[var(--color-navy-900)]">
        {copy.heading}
      </h2>
      <p className="mt-2 text-sm text-[var(--color-muted)]">{copy.subtitle}</p>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
        {/* Honeypot field for spam protection */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="companyWebsite">Website</label>
          <input
            id="companyWebsite"
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={companyWebsite}
            onChange={(e) => setCompanyWebsite(e.target.value)}
          />
        </div>

        <div>
          <label
            htmlFor="cb-name"
            className="block text-sm font-semibold text-[var(--color-navy-900)]"
          >
            {copy.nameLabel} <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="cb-name"
            name="name"
            type="text"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
          />
        </div>

        <div>
          <label
            htmlFor="cb-phone"
            className="block text-sm font-semibold text-[var(--color-navy-900)]"
          >
            {copy.phoneLabel} <span className="text-[var(--color-danger)]">*</span>
          </label>
          <input
            id="cb-phone"
            name="phone"
            type="tel"
            required
            maxLength={20}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
          />
          <p className="mt-1 text-xs text-[var(--color-muted)]">
            {lang === "bn" ? "উদাহরণ: +91 98XXXXXXXX" : "Example: +91 98XXXXXXXX or 10-digit mobile"}
          </p>
        </div>

        <div>
          <label
            htmlFor="cb-window"
            className="block text-sm font-semibold text-[var(--color-navy-900)]"
          >
            {copy.windowLabel}
          </label>
          <select
            id="cb-window"
            name="preferredWindow"
            value={preferredWindow}
            onChange={(e) => setPreferredWindow(e.target.value)}
            className="mt-1.5 w-full rounded-lg border border-[var(--color-border)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink)]"
          >
            <option value="evening-early">
              {lang === "bn" ? "সন্ধ্যা ৬:০০ – ৭:৩০ (সোম–শনি)" : "Evening 6:00 PM – 7:30 PM (Mon–Sat)"}
            </option>
            <option value="evening-late">
              {lang === "bn" ? "সন্ধ্যা ৭:৩০ – রাত ৯:০০ (সোম–শনি)" : "Evening 7:30 PM – 9:00 PM (Mon–Sat)"}
            </option>
            <option value="any">
              {lang === "bn" ? "ক্লিনিক খোলা থাকার যেকোনো সময়" : "Any clinic hours"}
            </option>
          </select>
        </div>

        <div className="flex items-start gap-2.5">
          <input
            id="cb-consent"
            name="consent"
            type="checkbox"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 rounded border-[var(--color-border)]"
          />
          <label htmlFor="cb-consent" className="text-xs leading-relaxed text-[var(--color-ink)]">
            {copy.consentLabel}{" "}
            <Link
              href="/privacy"
              className="font-semibold text-[var(--color-teal-700)] underline"
            >
              {copy.privacyLink}
            </Link>
            .
          </label>
        </div>

        {status === "error" && (
          <div
            role="alert"
            className="rounded-lg border border-red-300 bg-red-50 p-3 text-sm font-medium text-[var(--color-danger)]"
          >
            {message}
          </div>
        )}

        {status === "success" && (
          <div
            role="status"
            className="rounded-lg border border-teal-300 bg-[var(--color-teal-100)] p-3.5 text-sm text-[var(--color-navy-900)]"
          >
            <p className="font-semibold">{message}</p>
            {referenceId && (
              <p className="mt-1 text-xs text-[var(--color-navy-700)]">
                Reference ID: <span className="font-mono font-semibold">{referenceId}</span>
              </p>
            )}
          </div>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--color-teal-600)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--color-teal-700)] disabled:opacity-60 sm:w-auto"
        >
          {status === "submitting" ? copy.submitting : copy.submit}
        </button>
      </form>
    </section>
  );
}
