import { getPosts, getSite } from "@/lib/cms";
import { abs, BRAND } from "@/lib/seo";

export const dynamic = "force-dynamic";

const esc = (text: string) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const [site, posts] = await Promise.all([getSite(), getPosts()]);
  if (!site.allowIndexing) return new Response("Not found", { status: 404 });
  const items = posts
    .slice(0, 30)
    .map((post) => {
      const url = abs("/blog/" + post.slug);
      return `<item><title>${esc(post.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate><description>${esc(post.excerpt || "")}</description></item>`;
    })
    .join("\n");
  const updated = posts[0] ? new Date(posts[0].publishedAt).toUTCString() : new Date().toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${BRAND} blog</title>
<link>${abs("/blog")}</link>
<description>Practical notes on websites, SEO, social media, paid campaigns and brand content for growing businesses.</description>
<language>en-us</language>
<lastBuildDate>${updated}</lastBuildDate>
<atom:link href="${abs("/blog/feed.xml")}" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { "content-type": "application/rss+xml; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
