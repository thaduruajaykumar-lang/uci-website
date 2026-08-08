import type { MetadataRoute } from "next";

// NOTE: replace this with your real production domain once it's known —
// do not hard-code a temporary deployment URL (per project spec).
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";

const routes = ["", "/about", "/products", "/projects", "/gallery", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
