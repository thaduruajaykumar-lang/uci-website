import type { MetadataRoute } from "next";

// NOTE: replace this with your real production domain once it's known —
// do not hard-code a temporary deployment URL (per project spec).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
