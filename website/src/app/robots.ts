import type { MetadataRoute } from "next";
import { CLINIC_PROFILE } from "@/data/clinic";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${CLINIC_PROFILE.siteUrl}/sitemap.xml`,
  };
}
