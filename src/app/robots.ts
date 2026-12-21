import type { MetadataRoute } from "next";
import { PROFILE, SITE_URL } from "@/data/profile";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: PROFILE.githubUrl ? SITE_URL : undefined,
  };
}
