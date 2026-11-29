import type { MetadataRoute } from "next";
import { brands, skus } from "@/catalog";
import { siteOrigin } from "@/lib/site";

// Resolve origin from the deploy environment, not a localhost build snapshot.
export const dynamic = "force-dynamic";

const STATIC_PATHS = [
  "/",
  "/tiers",
  "/guide",
  "/passport",
  "/price-bands",
  "/map",
  "/houses",
  "/aromas",
  "/about",
] as const;

const STATIC_PRIORITY: Record<(typeof STATIC_PATHS)[number], number> = {
  "/": 1,
  "/tiers": 0.9,
  "/guide": 0.9,
  "/map": 0.9,
  "/aromas": 0.85,
  "/price-bands": 0.85,
  "/houses": 0.85,
  "/passport": 0.8,
  "/about": 0.75,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  // Prefer a stable build-time stamp over `new Date()` on every request so
  // Google does not see every URL as freshly modified on each crawl.
  const lastModified = process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE
    ? new Date(process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE)
    : new Date();

  return [
    ...STATIC_PATHS.map((path) => ({
      url: `${origin}${path === "/" ? "" : path}`,
      lastModified,
      changeFrequency: path === "/" ? ("daily" as const) : ("weekly" as const),
      priority: STATIC_PRIORITY[path],
    })),
    ...brands.map((brand) => ({
      url: `${origin}/brand/${brand.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...skus.map((sku) => ({
      url: `${origin}/sku/${sku.id}`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
