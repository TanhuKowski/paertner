import { withPayload } from "@payloadcms/next/withPayload";
// Everything the site loads is its own, apart from Cloudflare's visitor counter and Google Analytics. Next.js writes small inline scripts
// and styles, so those stay allowed; the development server also needs eval for hot reload.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "production" ? "" : " 'unsafe-eval'"} https://static.cloudflareinsights.com https://*.googletagmanager.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com",
  "frame-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

const config = withPayload({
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
      // The Studio page was removed on 2026-12-11.
      { source: "/studio", destination: "/", permanent: true },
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
          { key: "Strict-Transport-Security", value: "max-age=31536000" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Content-Security-Policy", value: csp },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()",
          },
        ],
      },
      // Photos and brand files never change under the same name.
      { source: "/images/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
      { source: "/identity/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] },
    ];
  },
});

// Payload adds Critical-CH for its own admin screens, which are closed here. On a first visit that header makes the
// browser ask for the page twice, so it is left out.
const payloadHeaders = config.headers;
config.headers = async () =>
  (await payloadHeaders()).map((rule) => ({ ...rule, headers: rule.headers.filter((h) => h.key.toLowerCase() !== "critical-ch") }));

export default config;
