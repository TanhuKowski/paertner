import { withPayload } from "@payloadcms/next/withPayload";
export default withPayload({
  poweredByHeader: false,
  outputFileTracingExcludes: {
    "/*": [
      "./Brandkit/**/*",
      "./WEBSITE_PLAN.md",
      "./scrollcraft/**/*",
      "./.local/**/*",
      "./data/**/*",
      "./.env*",
    ],
  },
  images: { qualities: [75, 85], formats: ["image/avif", "image/webp"], minimumCacheTTL: 2592000 },
  // The website is managed in paertner Dashboard; Payload's own admin screens are closed. The REST API under /api
  // stays, since the dashboard edits content through it.
  async redirects() {
    const dashboard = (process.env.DASHBOARD_URL || "https://app.paertner.com").replace(/\/$/, "");
    return [
      { source: "/admin", destination: dashboard + "/app/website", permanent: false },
      { source: "/admin/:path*", destination: dashboard + "/app/website", permanent: false },
      // The work pages were removed on 2026-12-11; old links land on the services.
      { source: "/work", destination: "/services", permanent: true },
      { source: "/work/:path*", destination: "/services", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      // Photos and brand files never change under the same name.
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/identity/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
});
