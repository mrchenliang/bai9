import type { MetadataRoute } from "next";
import { PRODUCTION_ORIGIN, siteOrigin } from "@/lib/site";

// Resolve origin from the deploy environment, not a localhost build snapshot.
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const origin = siteOrigin();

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

  // Always advertise the primary www sitemap — apex /sitemap.xml 308s to www,
  // which Search Console reports as "Page with redirect" when submitted as-is.
  const publicOrigin = process.env.VERCEL_ENV === "production" ? PRODUCTION_ORIGIN : origin;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/api/*"],
      },
    ],
    sitemap: `${publicOrigin}/sitemap.xml`,
    host: new URL(publicOrigin).host,
  };
}
