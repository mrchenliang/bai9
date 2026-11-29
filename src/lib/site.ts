/** Stable public origin for canonicals, sitemap, and JSON-LD. */
export function siteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  // Preview / local only — never preferred for production canonicals.
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

export const SITE_NAME = "Chinese Baijiu Museum";
export const SITE_NAME_ZH = "中国白酒博物馆";
export const SITE_TAGLINE = "The grain spirits China actually argues about.";
export const SITE_DESCRIPTION =
  "Chinese Baijiu Museum (酒) — a permanent editorial archive of China’s grain spirits: tier system, table signals, GB/T standards, and drinking passport.";
