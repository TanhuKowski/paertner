import type { MetadataRoute } from "next";
import { getServices, getPosts, getPage, getSite } from "@/lib/cms";
import { origin } from "@/lib/seo";
import { LOCAL_PAGES, localPath } from "@/lib/local-pages";
import { AREA_PAGES, areaPath } from "@/lib/area-pages";
import { GENERIC_PAIRS, serviceAreaPath } from "@/lib/service-areas";
import { ZIP_PAGES, zipPath } from "@/lib/zip-pages";

export const dynamic = "force-dynamic";

const ROUTES: { path: string; priority: number; changeFrequency: "weekly" | "monthly" | "yearly" }[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/services", priority: 0.9, changeFrequency: "monthly" },
  { path: "/quote", priority: 0.9, changeFrequency: "monthly" },
  { path: "/areas", priority: 0.7, changeFrequency: "monthly" },
  { path: "/startups", priority: 0.7, changeFrequency: "monthly" },
  { path: "/book", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" },
  { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
  { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
];

type Dated = { updatedAt?: string | null; noIndex?: boolean | null; canonicalURL?: string | null };
const listed = (doc: Dated | undefined) => !doc?.noIndex && !doc?.canonicalURL;
const date = (doc: Dated | undefined, fallback: Date) => (doc?.updatedAt ? new Date(doc.updatedAt) : fallback);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [site, services, posts, pages] = await Promise.all([getSite(), getServices(), getPosts(), Promise.all(ROUTES.map((r) => getPage(r.path.slice(1) || "home")))]);
  if (!site.allowIndexing) return [];
  const siteDate = date(site as Dated, new Date());
  const newest = (docs: Dated[]) => docs.reduce((latest, d) => (date(d, siteDate) > latest ? date(d, siteDate) : latest), siteDate);
  return [
    ...ROUTES.map((r, i) => ({ r, page: pages[i] as Dated | undefined }))
      .filter(({ page }) => listed(page))
      .map(({ r, page }) => ({
        url: origin + (r.path || "/"),
        lastModified: r.path === "/blog" ? newest(posts as Dated[]) : r.path === "/services" || r.path === "" ? newest(services as Dated[]) : date(page, siteDate),
        changeFrequency: r.changeFrequency,
        priority: r.priority,
      })),
    ...services.filter((s) => listed(s as Dated)).map((s) => ({ url: `${origin}/services/${s.slug}`, lastModified: date(s as Dated, siteDate), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...(services.some((s) => s.slug === "seo" && listed(s as Dated)) ? LOCAL_PAGES.map((p) => ({ url: origin + localPath(p), lastModified: siteDate, changeFrequency: "monthly" as const, priority: 0.7 })) : []),
    ...(services.some((s) => s.slug === "digital-marketing" && listed(s as Dated)) ? AREA_PAGES.map((p) => ({ url: origin + areaPath(p), lastModified: siteDate, changeFrequency: "monthly" as const, priority: 0.7 })) : []),
    ...GENERIC_PAIRS.filter((pair) => services.some((s) => s.slug === pair.service && listed(s as Dated))).map((pair) => ({ url: origin + serviceAreaPath(pair.service, pair.area), lastModified: siteDate, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...ZIP_PAGES.map((p) => ({ url: origin + zipPath(p.zip), lastModified: siteDate, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...posts.filter((p) => listed(p as Dated)).map((p) => ({ url: `${origin}/blog/${p.slug}`, lastModified: date(p as Dated, siteDate), changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
