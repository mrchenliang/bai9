import type { MetadataRoute } from "next";
import { brands, skus, skusForBrand } from "@/catalog";
import { PRODUCTION_ORIGIN, siteOrigin } from "@/lib/site";

// Resolve origin from the deploy environment, not a localhost build snapshot.
export const dynamic = "force-dynamic";

// Deterministic catalog revision timestamp used when the deploy host does not
// inject VERCEL_GIT_COMMIT_AUTHOR_DATE, so crawlers see a stable <lastmod>.
const CATALOG_LAST_MODIFIED = new Date("2026-12-17T00:00:00Z");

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
  const lastModified = process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE
    ? new Date(process.env.VERCEL_GIT_COMMIT_AUTHOR_DATE)
    : CATALOG_LAST_MODIFIED;

  return [
    ...STATIC_PATHS.map((path) => ({
      url: sitemapUrl(origin, path),
      lastModified,
      changeFrequency: path === "/" ? ("daily" as const) : ("weekly" as const),
      priority: STATIC_PRIORITY[path],
    })),
    ...brands.map((brand) => {
      const images = skusForBrand(brand.id)
        .map((sku) => sku.image)
        .filter((img): img is string => Boolean(img))
        .map((img) => sitemapUrl(origin, img));

      return {
        url: sitemapUrl(origin, `/brand/${brand.id}`),
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.75,
        ...(images.length > 0 ? { images } : {}),
      };
    }),
    ...skus.map((sku) => ({
      url: sitemapUrl(origin, `/sku/${sku.id}`),
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.8,
      ...(sku.image ? { images: [sitemapUrl(origin, sku.image)] } : {}),
    })),
  ];
}
