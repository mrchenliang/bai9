import type { MetadataRoute } from "next";
import { brands, skus } from "@/catalog";
import { PRODUCTION_ORIGIN, siteOrigin } from "@/lib/site";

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

/** Sitemap must list only final URLs that return 200 (no host/path redirects). */
function sitemapOrigin(): string {
  // Preview bots are blocked in robots.ts — keep preview URLs local to the deploy.
  if (process.env.VERCEL_ENV === "preview") return siteOrigin();
  // Production (and local checks) always emit the live primary host. Apex 308s to
  // www, so apex locs show up in Search Console as "Page with redirect".
  return PRODUCTION_ORIGIN;
}

function sitemapUrl(origin: string, path: string): string {
  if (path === "/") return `${origin}/`;
  return `${origin}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = sitemapOrigin();
  // Only emit lastmod when Vercel provides a stable commit timestamp. A fresh
  // `new Date()` on every request makes every URL look modified on each crawl.
  const lastModified = process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE
    ? new Date(process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE)
    : undefined;

  return [
    ...STATIC_PATHS.map((path) => ({
      url: sitemapUrl(origin, path),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: path === "/" ? ("daily" as const) : ("weekly" as const),
      priority: STATIC_PRIORITY[path],
    })),
    ...brands.map((brand) => ({
      url: sitemapUrl(origin, `/brand/${brand.id}`),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
    ...skus.map((sku) => ({
      url: sitemapUrl(origin, `/sku/${sku.id}`),
      ...(lastModified ? { lastModified } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
