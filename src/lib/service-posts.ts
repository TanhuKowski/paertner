/** The guides shown on each service page, most relevant first. Slugs of posts that are not published are skipped. */
export const SERVICE_POSTS: Record<string, string[]> = {
  seo: ["local-seo-checklist-for-small-businesses", "local-keyword-research-for-small-business", "how-to-optimize-google-business-profile", "how-long-does-seo-take", "how-to-get-more-google-reviews", "how-to-respond-to-negative-reviews", "how-to-write-title-tags-and-meta-descriptions", "seo-starts-with-customer-questions"],
  "paid-media": ["google-ads-vs-seo-for-small-business", "how-to-set-a-google-ads-budget", "google-ads-negative-keywords", "how-to-track-where-leads-come-from", "connect-campaigns-to-useful-landing-pages", "how-much-does-digital-marketing-cost-for-a-small-business"],
  "websites-web-apps": ["small-business-website-checklist", "how-to-write-a-service-page", "core-web-vitals-for-small-business", "a-better-website-starts-with-a-clearer-brief", "connect-campaigns-to-useful-landing-pages"],
  "social-media": ["which-social-media-platforms-for-small-business", "short-video-for-small-business", "build-a-sustainable-social-content-rhythm", "how-to-get-more-google-reviews", "how-to-optimize-google-business-profile"],
  "brand-content": ["a-recognizable-brand-voice-needs-practical-rules", "small-business-brand-style-guide", "how-to-write-a-service-page", "short-video-for-small-business", "build-a-sustainable-social-content-rhythm", "seo-starts-with-customer-questions"],
  "digital-marketing": ["small-business-marketing-audit", "90-day-marketing-plan-for-small-business", "how-much-does-digital-marketing-cost-for-a-small-business", "how-to-choose-a-digital-marketing-agency", "google-ads-vs-seo-for-small-business"],
  "custom-software": ["when-does-a-small-business-need-a-crm", "how-to-track-where-leads-come-from", "bring-your-website-and-marketing-into-one-plan", "a-better-website-starts-with-a-clearer-brief"],
  "business-analysis": ["how-to-track-where-leads-come-from", "when-does-a-small-business-need-a-crm", "bring-your-website-and-marketing-into-one-plan", "how-to-choose-a-digital-marketing-agency", "how-much-does-digital-marketing-cost-for-a-small-business"],
};

export function guidesFor<T extends { slug: string }>(service: string, posts: T[], limit = 3): T[] {
  return (SERVICE_POSTS[service] || []).map((slug) => posts.find((p) => p.slug === slug)).filter((p): p is T => Boolean(p)).slice(0, limit);
}
