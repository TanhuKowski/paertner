import type { Metadata } from "next";
import { getSite, getPage } from "./cms";
import { picture } from "./stock";

export const origin = (process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:3000").replace(/\/$/, "");
export const BRAND = "Paertner";
/** Published in the site's own privacy notice and terms. */
export const COMPANY = { legalName: "Paertner LLC", locality: "Arlington", region: "VA", country: "US" };
export const DEFAULT_SHARE_IMAGE = "/identity/social.png";

export const abs = (path: string) => (/^https?:\/\//.test(path) ? path : origin + (path.startsWith("/") ? path : "/" + path));
/** Headline markers (*like this*) are for the page only. */
export const plain = (text: string) => text.replace(/\*/g, "");

type SEO = { seoTitle?: string | null; seoDescription?: string | null; seoImage?: { url?: string | null } | number | null; canonicalURL?: string | null; noIndex?: boolean | null };
const PAGES = ["home", "services", "studio", "book", "privacy", "terms", "blog"];

export async function meta(title: string, description: string, path = "/", image = "", entry?: SEO, article?: { publishedAt?: string | null; updatedAt?: string; author?: string | null }): Promise<Metadata> {
  const pageSlug = path === "/" ? "home" : path.slice(1);
  const [site, page] = await Promise.all([getSite(), PAGES.includes(pageSlug) ? getPage(pageSlug) : Promise.resolve(undefined)]);
  const seo = entry || page;
  title = plain(seo?.seoTitle || title);
  description = (seo?.seoDescription || description).replace(/\s+/g, " ").trim();
  if (description.length > 165) description = description.slice(0, 162).replace(/\s+\S*$/, "") + "...";
  const full = title.includes(BRAND) ? title : `${title} | ${BRAND}`;
  const share = typeof seo?.seoImage === "object" && seo.seoImage?.url ? seo.seoImage.url : image || picture(site.socialImage, { src: DEFAULT_SHARE_IMAGE, alt: BRAND }).src;
  const canonical = seo?.canonicalURL || abs(path);
  const index = Boolean(site.allowIndexing) && !seo?.noIndex;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical },
    robots: index ? { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } : { index: false, follow: true },
    openGraph: {
      title: full,
      description,
      url: canonical,
      type: article ? "article" : "website",
      siteName: BRAND,
      locale: "en_US",
      images: [{ url: abs(share) }],
      ...(article ? { publishedTime: article.publishedAt || undefined, modifiedTime: article.updatedAt, authors: article.author ? [article.author] : [] } : {}),
    },
    twitter: { card: "summary_large_image", title: full, description, images: [abs(share)] },
  };
}

// Structured data (schema.org). One Organization node is shared by @id, so every page describes the same business.
const ORG_ID = origin + "/#organization";
const SITE_ID = origin + "/#website";

/** The company's own profiles: shown in the footer and named to search engines as the same organization. */
export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/company/paertner" },
  { label: "Instagram", href: "https://www.instagram.com/paertneragency/" },
];

export function organizationLd(site: { email?: string | null; heroDescription?: string | null }, services: { title: string; slug: string }[] = []) {
  return {
    "@type": ["Organization", "ProfessionalService"],
    "@id": ORG_ID,
    name: BRAND,
    legalName: COMPANY.legalName,
    url: origin + "/",
    logo: abs("/identity/apple-touch-icon.png"),
    image: abs(DEFAULT_SHARE_IMAGE),
    description: "Paertner is a digital marketing and web development agency in Arlington, Virginia. One team for SEO, social media, paid advertising, brand content, websites and web applications.",
    email: site.email || "hello@paertner.com",
    address: { "@type": "PostalAddress", addressLocality: COMPANY.locality, addressRegion: COMPANY.region, addressCountry: COMPANY.country },
    areaServed: { "@type": "Country", name: "United States" },
    sameAs: SOCIAL_LINKS.map((l) => l.href),
    knowsAbout: ["Digital marketing", "Search engine optimization", "Local SEO", "Social media marketing", "Paid advertising", "Web design", "Web development", "Brand strategy", "Content production", "Business analysis"],
    contactPoint: { "@type": "ContactPoint", contactType: "sales", email: site.email || "hello@paertner.com", url: origin + "/quote", availableLanguage: ["English"] },
    ...(services.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Services",
            itemListElement: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: origin + "/services/" + s.slug } })),
          },
        }
      : {}),
  };
}

export const websiteLd = () => ({ "@type": "WebSite", "@id": SITE_ID, url: origin + "/", name: BRAND, inLanguage: "en-US", publisher: { "@id": ORG_ID } });

export const breadcrumbLd = (items: { label: string; href?: string }[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: [{ label: "Home", href: "/" }, ...items].map((item, i) => ({ "@type": "ListItem", position: i + 1, name: item.label, ...(item.href ? { item: abs(item.href) } : {}) })),
});

export const faqLd = (faqs: { question: string; answer: string }[]) => ({
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
});

export const webPageLd = (path: string, name: string, description: string, type = "WebPage") => ({
  "@type": type,
  "@id": abs(path) + "#webpage",
  url: abs(path),
  name: plain(name),
  description,
  inLanguage: "en-US",
  isPartOf: { "@id": SITE_ID },
  about: { "@id": ORG_ID },
});

export const serviceLd = (s: { title: string; slug: string; intro: string; deliverables: { label: string }[] }, name: string, image: string) => ({
  "@type": "Service",
  "@id": abs("/services/" + s.slug) + "#service",
  name,
  serviceType: s.title,
  description: s.intro,
  url: abs("/services/" + s.slug),
  image: abs(image),
  provider: { "@id": ORG_ID },
  areaServed: { "@type": "Country", name: "United States" },
  hasOfferCatalog: { "@type": "OfferCatalog", name: s.title, itemListElement: s.deliverables.map((d) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: d.label } })) },
});

export const articleLd = (post: { title: string; slug: string; excerpt: string; author?: string | null; publishedAt: string; updatedAt?: string }, image: string, words: number) => ({
  "@type": "BlogPosting",
  "@id": abs("/blog/" + post.slug) + "#article",
  headline: post.title,
  description: post.excerpt,
  image: [abs(image)],
  datePublished: post.publishedAt,
  dateModified: post.updatedAt || post.publishedAt,
  wordCount: words,
  inLanguage: "en-US",
  mainEntityOfPage: abs("/blog/" + post.slug),
  author: post.author && post.author !== BRAND ? { "@type": "Person", name: post.author } : { "@id": ORG_ID },
  publisher: { "@id": ORG_ID },
});

/** One script tag with a @graph, escaped so content can never close the tag. */
export const graph = (...nodes: object[]) => JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }).replace(/</g, "\\u003c");
