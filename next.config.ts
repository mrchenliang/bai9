import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Legacy route renames — permanent (308) so Google consolidates indexing onto the
  // current URLs instead of treating old paths as soft-404 / "Crawled – not indexed".
  async redirects() {
    return [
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
