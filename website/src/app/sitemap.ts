import type { MetadataRoute } from "next";
import { CLINIC_PROFILE, SERVICES } from "@/data/clinic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = CLINIC_PROFILE.siteUrl;
  const staticRoutes = [
    "",
    "/about",
    "/treatments",
    "/doctors",
    "/patient-information",
    "/contact",
    "/privacy",
    "/disclaimer",
  ];

  const serviceRoutes = SERVICES.map((s) => `/treatments/${s.slug}`);

  return [...staticRoutes, ...serviceRoutes].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-11-28"),
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : 0.8,
  }));
}
