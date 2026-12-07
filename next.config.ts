import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Legacy route renames — permanent (308) so Google consolidates indexing onto the
  // current URLs instead of treating old paths as soft-404 / "Crawled – not indexed".
  async redirects() {
    return [
      // Production *.vercel.app aliases duplicate the custom domain — send them to
      // www so Google does not index a second host alongside the sitemap.
      {
        source: "/:path*",
        has: [{ type: "host", value: "bai9.vercel.app" }],
        destination: "https://www.bai9.app/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "jiu.vercel.app" }],
        destination: "https://www.bai9.app/:path*",
        permanent: true,
      },
      // Collapse Next soft-match of /index onto homepage content
      { source: "/index", destination: "/", permanent: true },
      // Removed shopping directory still linked from old crawls / nav
      { source: "/shops", destination: "/houses", permanent: true },
      { source: "/shops/:path*", destination: "/houses", permanent: true },
      { source: "/shop", destination: "/houses", permanent: true },
      { source: "/shop/:path*", destination: "/houses", permanent: true },
      // Bare collection indexes that 404 without a listing page
      { source: "/brand", destination: "/houses", permanent: true },
      { source: "/sku", destination: "/tiers", permanent: true },
      // Passport card share URLs no longer exist as standalone pages
      { source: "/passport/share", destination: "/passport", permanent: true },
      { source: "/passport/card", destination: "/passport", permanent: true },
      // Legacy route renames
      { source: "/brands", destination: "/houses", permanent: true },
      { source: "/brands/:path*", destination: "/houses", permanent: true },
      { source: "/banquets", destination: "/guide", permanent: true },
      { source: "/banquets/:path*", destination: "/guide", permanent: true },
      { source: "/table", destination: "/guide", permanent: true },
      { source: "/table/:path*", destination: "/guide", permanent: true },
      { source: "/provinces", destination: "/map", permanent: true },
      { source: "/provinces/:path*", destination: "/map", permanent: true },
      { source: "/maps", destination: "/map", permanent: true },
      { source: "/maps/:path*", destination: "/map", permanent: true },
      { source: "/sheet", destination: "/price-bands", permanent: true },
      { source: "/sheet/:path*", destination: "/price-bands", permanent: true },
      { source: "/medals", destination: "/tiers", permanent: true },
      { source: "/medals/:path*", destination: "/tiers", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      // Keep sitemap responses cacheable at the edge so crawlers see a stable file.
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, s-maxage=3600, stale-while-revalidate=86400" }],
      },
    ];
  },
  outputFileTracingIncludes: {
    "/opengraph-image": ["./public/images/studio/**/*"],
    "/tiers/opengraph-image": ["./public/images/studio/**/*"],
    "/guide/opengraph-image": ["./public/images/studio/**/*"],
    "/price-bands/opengraph-image": ["./public/images/studio/**/*"],
    "/about/opengraph-image": ["./public/images/history/**/*"],
    "/brand/[id]/opengraph-image": ["./public/images/studio/**/*"],
    "/sku/[id]/opengraph-image": ["./public/images/studio/**/*"],
    "/api/passport-card": ["./public/images/studio/**/*"],
  },
};

export default nextConfig;
