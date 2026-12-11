import { getSite } from "@/lib/cms";
import { origin } from "@/lib/seo";

export const dynamic = "force-dynamic";

// Search engines and AI assistants may read every public page. The AI crawlers are named so that a host or proxy
// rule written for "unknown bots" can never shut them out by accident; they get the same rules as everyone else.
// Written by hand instead of Next.js's robots file so it can carry Content Signals (contentsignals.org, read by
// Cloudflare's agent readiness check): search, AI answers and AI training may all use this site's content.
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "CCBot", "meta-externalagent", "Amazonbot", "DuckAssistBot", "MistralAI-User"];

export async function GET() {
  const site = await getSite();
  const rules = site.allowIndexing
    ? ["Content-Signal: search=yes, ai-input=yes, ai-train=yes", "Allow: /", "Disallow: /admin", "Allow: /api/media/file/", "Disallow: /api/"]
    : ["Disallow: /"];
  const text = ["User-Agent: *", ...rules, "", ...AI_CRAWLERS.map((name) => `User-Agent: ${name}`), ...rules, "", `Sitemap: ${origin}/sitemap.xml`, ""].join("\n");
  return new Response(text, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
