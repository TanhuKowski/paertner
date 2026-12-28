import "server-only";
import { getPosts, getServices, getSite } from "@/lib/cms";
import { getQuoteCatalog, quoteConfigured } from "@/lib/dashboard-quote";
import { COMPANY, origin } from "@/lib/seo";
import { seoFor } from "@/lib/service-seo";
import { serviceGuides } from "@/lib/service-guides";
import { AREA_PAGES, areaPath } from "@/lib/area-pages";

/**
 * llms.txt (llmstxt.org): a plain Markdown summary of the site for AI assistants, built from the same content the
 * pages show. `full` adds each service in detail, the packages with prices, and the common questions.
 */
export async function llmsText(full: boolean) {
  const [site, services, posts] = await Promise.all([getSite(), getServices(), getPosts()]);
  const email = site.email || "hello@paertner.com";
  const out: string[] = [
    "# Paertner",
    "",
    `> Paertner (${COMPANY.legalName}) is a digital marketing and web development agency in ${COMPANY.locality}, Virginia, United States. One team for SEO, social media, paid advertising, brand and content production, websites, web applications and business analysis. Quotes are free: visitors choose a package at ${origin}/quote, see an estimate, and book a free 30 minute call. The plan and the price are agreed before any work starts.`,
    "",
    `Contact: ${email}. Website: ${origin}/. Paertner does not publish a phone number; the quote form and email are the ways to reach the team.`,
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${seoFor(s).heading}](${origin}/services/${s.slug}): ${s.intro}`),
    "",
    "## Key pages",
    "",
    `- [Get a quote](${origin}/quote): request a quote for a monthly plan or single services; reply by email within one business day`,
    `- [All services](${origin}/services): every service with what it includes`,
    `- [Contact](${origin}/book): send a message to the team`,
    `- [For startups](${origin}/startups): what a startup needs at each stage, from the message and website to growth`,
    `- [Blog](${origin}/blog): practical notes on websites, SEO, social media and campaigns`,
    "",
  ];
  out.push("## Areas served", "", `Paertner is based in Arlington, Virginia and works remotely with businesses across the United States. These pages cover the Washington, DC area in detail:`, "", ...AREA_PAGES.map((p) => `- [Digital marketing in ${p.place}](${origin}${areaPath(p)}): ZIP codes ${p.zips.join(", ")}`), `- [All areas](${origin}/areas)`, "");
  if (posts.length) out.push("## Articles", "", ...posts.map((p) => `- [${p.title}](${origin}/blog/${p.slug}): ${p.excerpt}`), "");
  if (!full) {
    out.push("## More", "", `- [Full details for AI assistants](${origin}/llms-full.txt): services in depth, packages with prices, and common questions`, "");
    return out.join("\n");
  }

  out.push("## Services in detail", "");
  for (const s of services) {
    const seo = seoFor(s);
    const guide = serviceGuides[s.slug];
    out.push(`### ${seo.heading}`, "", `URL: ${origin}/services/${s.slug}`, "", s.intro, "", "What is included:", ...s.deliverables.map((d) => `- ${d.label}`), "", `Approach: ${s.approach}`, "", `Outcome: ${s.outcome}`, "");
    if (guide) out.push(`Good fit: ${guide.fit}`, "", "Process:", ...guide.steps.map((step, i) => `${i + 1}. ${step.title}. ${step.body}`), "");
    for (const f of seo.faqs) out.push(`Q: ${f.question}`, `A: ${f.answer}`, "");
  }

  if (quoteConfigured()) {
    try {
      const catalog = await getQuoteCatalog();
      out.push("## Packages and prices", "", `Prices are in US dollars. "From" prices are starting points; the final price is agreed with the team after a quote request at ${origin}/quote.`, "");
      for (const g of catalog.groups) {
        out.push(`### ${g.name}`, "");
        if (g.description) out.push(g.description, "");
        for (const p of g.packages) out.push(`- ${p.name}: ${p.priceText}${p.priceNote ? ` (${p.priceNote})` : ""}${p.gain ? `. ${p.gain}` : ""}`);
        out.push("");
      }
    } catch {
      // The quote form is the source for prices; without it this section is left out.
    }
  }

  if (site.faqs.length) {
    out.push("## Common questions", "");
    for (const f of site.faqs) out.push(`Q: ${f.question}`, `A: ${f.answer}`, "");
  }
  out.push("## How Paertner works", "", ...site.methodSteps.map((step, i) => `${i + 1}. ${step.title} ${step.body}`), "");
  return out.join("\n");
}
