/** Public production host — must match Vercel's primary domain (www). */
export const PRODUCTION_ORIGIN = "https://www.bai9.app";

const PRODUCTION_HOSTS = new Set(["www.bai9.app", "bai9.app"]);

/** Collapse apex / www / env drift onto the single primary origin. */
function normalizePublicOrigin(raw: string): string {
  const cleaned = raw.trim().replace(/\/$/, "");
  try {
    const host = new URL(cleaned).host.toLowerCase();
    if (PRODUCTION_HOSTS.has(host) || host.endsWith(".bai9.app")) {
      return PRODUCTION_ORIGIN;
    }
  } catch {
    // Not an absolute URL — fall through.
  }
  return cleaned;
}

/** Stable public origin for canonicals, sitemap, and JSON-LD. */
export function siteOrigin(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizePublicOrigin(explicit);

  // Prefer the live www host over apex. Apex currently 308s to www, so apex
  // canonicals/sitemap URLs show up in Search Console as redirects / 404 noise.
  if (process.env.VERCEL_ENV === "production") {
    return PRODUCTION_ORIGIN;
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
    if (PRODUCTION_HOSTS.has(host) || host.endsWith(".bai9.app")) {
      return PRODUCTION_ORIGIN;
    }
    // Custom domain attached in Vercel may still report the *.vercel.app project URL.
    if (!host.endsWith(".vercel.app")) {
      return `https://${host}`;
    }
    return PRODUCTION_ORIGIN;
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
