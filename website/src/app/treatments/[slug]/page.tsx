import React from "react";
import { notFound } from "next/navigation";
import { SERVICES } from "@/data/clinic";
import { TreatmentDetailClient } from "@/components/TreatmentDetailClient";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function TreatmentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  return <TreatmentDetailClient service={service} />;
}
