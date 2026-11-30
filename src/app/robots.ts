import type { MetadataRoute } from "next";
import { PRODUCTION_ORIGIN, siteOrigin } from "@/lib/site";

// Resolve origin from the deploy environment, not a localhost build snapshot.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();
  const host = new URL(origin).host;

  // Keep preview deployments out of the index — they show up in GSC as
  // "Discovered / Crawled – currently not indexed" noise.
  if (process.env.VERCEL_ENV === "preview") {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/api/*"],
      },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: process.env.VERCEL_ENV === "production" ? new URL(PRODUCTION_ORIGIN).host : host,
  };
}
