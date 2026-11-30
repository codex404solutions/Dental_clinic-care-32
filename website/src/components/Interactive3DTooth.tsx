"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const LAYERS = [
  {
    id: "enamel",
    title: { en: "Enamel & Preventive Care", bn: "এনামেল ও প্রতিরোধমূলক যত্ন" },
    summary: {
      en: "Routine oral check-ups, plaque & tartar scaling, and early cavity detection.",
      bn: "নিয়মিত মুখের পরীক্ষা, প্লাক ও টার্টার পরিষ্কার এবং প্রাথমিক ক্ষয় শনাক্তকরণ।",
    },
    href: "/treatments/preventive-care",
    depth: "Layer 01",
  },
  {
    id: "restorative",
    title: { en: "Restorative & Root Care", bn: "ফিলিং ও রুট ক্যানেল যত্ন" },
    summary: {
      en: "Tooth-coloured fillings and root canal evaluation to preserve natural teeth.",
      bn: "প্রাকৃতিক দাঁত সংরক্ষণের জন্য ফিলিং ও রুট ক্যানেল পরামর্শ।",
    },
    href: "/treatments/root-canal-care",
    depth: "Layer 02",
  },
  {
    id: "implant",
    title: { en: "Crowns & Implant Support", bn: "ক্রাউন ও ইমপ্ল্যান্ট সহায়তা" },
    summary: {
      en: "Clinical assessment for crowns, bridges, and dental implant prosthetics.",
      bn: "ক্রাউন, ব্রিজ এবং ডেন্টাল ইমপ্ল্যান্টের জন্য ক্লিনিক্যাল মূল্যায়ন।",
    },
    href: "/treatments/dental-implants",
    depth: "Layer 03",
  },
] as const;

export function Interactive3DTooth() {
  const { lang, t } = useLanguage();
  const [activeId, setActiveId] = useState<(typeof LAYERS)[number]["id"]>("enamel");
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const activeLayer = LAYERS.find((l) => l.id === activeId) ?? LAYERS[0];

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: Number((-py * 12).toFixed(2)), y: Number((px * 14).toFixed(2)) });
  }

  function resetTilt() {
    setTilt({ x: 0, y: 0 });
  }

  return (
    <div className="grid items-center gap-8 rounded-2xl border border-[var(--color-border)] bg-white p-6 shadow-sm lg:grid-cols-12 lg:p-8">
      <div className="lg:col-span-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-teal-700)]">
          {lang === "bn" ? "ইন্টারেক্টিভ ৩ডি কেয়ার মডেল" : "Interactive 3D Care Explorer"}
        </p>
        <h2 className="mt-2 text-2xl font-bold text-[var(--color-navy-900)] sm:text-3xl">
          {lang === "bn"
            ? "দাঁতের প্রতিটি স্তরের যত্ন বুঝুন"
            : "Explore Dental Care by Clinical Layer"}
        </h2>
        <p className="mt-2.5 text-sm text-[var(--color-muted)]">
          {lang === "bn"
            ? "মডেলটি ঘুরিয়ে দেখতে কার্সার সরান অথবা নিচের স্তরগুলো নির্বাচন করুন।"
            : "Move your pointer over the 3D model or select a layer below to inspect how different dental services support oral health."}
        </p>

        <div className="mt-5 space-y-2.5" role="tablist" aria-label="Dental care layers">
          {LAYERS.map((layer) => {
            const selected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(layer.id)}
                className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all ${
                  selected
                    ? "border-[var(--color-teal-600)] bg-[var(--color-sky-50)] shadow-xs"
                    : "border-[var(--color-border)] bg-white hover:border-[var(--color-navy-700)]"
                }`}
              >
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-[var(--color-teal-700)]">
                    {layer.depth}
                  </span>
                  <span className="mt-0.5 block text-sm font-bold text-[var(--color-navy-900)]">
                    {t(layer.title)}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`mt-1 h-2.5 w-2.5 shrink-0 rounded-full transition-colors ${
                    selected ? "bg-[var(--color-teal-600)]" : "bg-[var(--color-border)]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-5 rounded-xl border border-[var(--color-border)] bg-[var(--color-sky-50)] p-4">
          <p className="text-sm text-[var(--color-ink)]">{t(activeLayer.summary)}</p>
          <Link
            href={activeLayer.href}
            className="mt-2.5 inline-flex text-sm font-semibold text-[var(--color-teal-700)] underline-offset-4 hover:underline"
          >
            {lang === "bn" ? "এই সেবা সম্পর্কে পড়ুন" : "Read about this service"} &rarr;
          </Link>
        </div>
      </div>

      {/* 3D Perspective Stage */}
      <div className="lg:col-span-6">
        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="perspective-stage relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[#F2F8FB] via-white to-[#DDF4F1] p-6 sm:min-h-[370px]"
        >
          {/* Subtle architectural grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-35"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, #9FB3C8 1px, transparent 0)",
              backgroundSize: "24px 24px",
            }}
          />

          <div
            className="preserve-3d relative flex h-64 w-64 items-center justify-center transition-transform duration-200 ease-out sm:h-72 sm:w-72"
            style={{
              transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
            }}
          >
            {/* Floating depth ring */}
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full border border-[var(--color-teal-600)]/25 bg-white/60 shadow-lg backdrop-blur-xs"
              style={{ transform: "translateZ(18px)" }}
            />

            {/* 3D Layered Tooth SVG */}
            <svg
              viewBox="0 0 220 240"
              className="relative h-56 w-56 drop-shadow-xl sm:h-64 sm:w-64"
              style={{ transform: "translateZ(42px)" }}
              role="img"
              aria-label="3D layered tooth diagram"
            >
              <defs>
                <linearGradient id="toothBodyGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="55%" stopColor="#F2F8FB" />
                  <stop offset="100%" stopColor="#D9E2EC" />
                </linearGradient>
                <linearGradient id="toothHighlight" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0F8B8D" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#102A43" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              {/* Outer Enamel */}
              <path
                d="M66 34 C46 34, 34 54, 38 82 C42 110, 56 128, 60 160 C63 186, 68 208, 82 208 C94 208, 98 176, 110 176 C122 176, 126 208, 138 208 C152 208, 157 186, 160 160 C164 128, 178 110, 182 82 C186 54, 174 34, 154 34 C138 34, 126 44, 110 44 C94 44, 82 34, 66 34 Z"
                fill="url(#toothBodyGrad)"
                stroke={activeId === "enamel" ? "#0F8B8D" : "#102A43"}
                strokeWidth={activeId === "enamel" ? "3.5" : "2"}
              />

              {/* Restorative / Pulp Core */}
              <path
                d="M84 74 C76 74, 72 86, 76 102 C82 122, 86 146, 88 172 C93 172, 98 144, 110 144 C122 144, 127 172, 132 172 C134 146, 138 122, 144 102 C148 86, 144 74, 136 74 C126 74, 120 82, 110 82 C100 82, 94 74, 84 74 Z"
                fill={activeId === "restorative" ? "#0F8B8D" : "url(#toothHighlight)"}
                fillOpacity={activeId === "restorative" ? "0.28" : "1"}
                stroke={activeId === "restorative" ? "#0F8B8D" : "#52606D"}
                strokeWidth={activeId === "restorative" ? "2.5" : "1.2"}
              />

              {/* Implant / Root Base Indicator */}
              <g opacity={activeId === "implant" ? 1 : 0.35}>
                <rect
                  x="96"
                  y="148"
                  width="28"
                  height="52"
                  rx="6"
                  fill={activeId === "implant" ? "#0F8B8D" : "#243B53"}
                  fillOpacity="0.2"
                  stroke={activeId === "implant" ? "#0F8B8D" : "#243B53"}
                  strokeWidth="2"
                />
                <line x1="98" y1="162" x2="122" y2="162" stroke="#0F8B8D" strokeWidth="2" />
                <line x1="98" y1="174" x2="122" y2="174" stroke="#0F8B8D" strokeWidth="2" />
                <line x1="98" y1="186" x2="122" y2="186" stroke="#0F8B8D" strokeWidth="2" />
              </g>
            </svg>

            {/* Floating Layer Badge */}
            <div
              className="absolute bottom-2 right-2 rounded-lg border border-[var(--color-border)] bg-white/95 px-3 py-1.5 text-xs font-semibold text-[var(--color-navy-900)] shadow-sm"
              style={{ transform: "translateZ(64px)" }}
            >
              {activeLayer.depth}: {t(activeLayer.title)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

