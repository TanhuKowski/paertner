/**
 * Stock photography (Unsplash and Wikimedia Commons, credits in public/images/stock/CREDITS.md). The pictures that shipped with the first
 * version of the site were generated; those files are recognized by name and replaced here, so an image an editor
 * uploads later in paertner Dashboard still wins.
 */
import blur from "./stock-blur.json";
import sizes from "./stock-widths.json";
import covers from "./stock-covers.json";

export type Picture = { src: string; alt: string; blur?: string; widths?: number[] };
type CmsImage = { url?: string | null; alt?: string | null; filename?: string | null } | number | null | undefined;

// Every photo also exists in smaller sizes and as a tiny blurred preview (scripts/stock-images.mjs writes them).
// "widths" lists the sizes, the last one being the full file.
const p = (name: string, alt: string): Picture => ({ src: `/images/stock/${name}.webp`, alt, blur: (blur as Record<string, string>)[name], widths: (sizes as Record<string, number[]>)[name] });

export const stock = {
  hero: p("hero", "A marketing team planning a campaign around a table in a studio office"),
  cta: p("cta", "A business owner smiling while reviewing a plan on a tablet"),
  book: p("book", "Notes being written in a notebook beside a laptop"),
  intro: [
    p("intro-team", "Four colleagues working on laptops at a shared wooden table"),
    p("intro-studio", "People reviewing work on screens in a studio"),
    p("intro-meeting", "A small team talking through ideas in a meeting room"),
  ],
  areas: {
    VA: p("area-va", "The Rosslyn skyline in Arlington, Virginia, seen from Key Bridge"),
    DC: p("area-dc", "An aerial view of Washington, DC west of the National Mall"),
    MD: p("area-md", "Office buildings above downtown Silver Spring, Maryland"),
  } as Record<string, Picture>,
  // Places that have a photo of their own. The others show the photo of their region.
  places: {
    "mclean-tysons-va": p("area-tysons", "An aerial view of new towers in Tysons, Virginia"),
    "reston-va": p("area-reston", "A line of office buildings at Reston Town Center, Virginia"),
    "bethesda-md": p("area-bethesda", "An aerial view of the National Institutes of Health campus in Bethesda, Maryland"),
    // Scenes, not views of the place itself: the alt text says what is shown.
    "alexandria-va": p("area-alexandria", (covers as Record<string, string>)["area-alexandria"]),
    "fairfax-va": p("area-fairfax", (covers as Record<string, string>)["area-fairfax"]),
    "falls-church-va": p("area-falls-church", (covers as Record<string, string>)["area-falls-church"]),
    "rockville-md": p("area-rockville", (covers as Record<string, string>)["area-rockville"]),
  } as Record<string, Picture>,
  services: {
    "custom-software": p("service-custom-software", "A developer working at a desk with two monitors"),
    "business-analysis": p("service-business-analysis", "A team mapping a process with sticky notes on a table"),
    "digital-marketing": p("service-digital-marketing", "Two marketers planning a strategy on a chalkboard"),
    "websites-web-apps": p("service-websites-web-apps", "A web designer building a website on two screens"),
    seo: p("service-seo-2", "An SEO specialist working on a laptop in front of large SEO letters"),
    "social-media": p("service-social-media-2", "A creator recording social media content at a desk with a microphone and camera"),
    "paid-media": p("service-paid-media", "A laptop showing an advertising performance dashboard"),
    "brand-content": p("service-brand-content", "A camera filming an interview for brand content"),
  } as Record<string, Picture>,
  posts: {
    "how-to-choose-a-digital-marketing-agency": p("post-choose-agency", "Two people shaking hands across a cafe table"),
    "how-to-get-more-google-reviews": p("post-google-reviews", "The counter of a neighborhood coffee shop"),
  "how-long-does-seo-take": p("post-seo-timeline", "An hourglass on a wooden table"),
  "small-business-website-checklist": p("post-website-checklist", "A laptop, a cup of coffee and a notepad on a wooden desk"),
  "how-to-optimize-google-business-profile": p("post-business-profile", "Storefronts along a small town main street"),
  "local-keyword-research-for-small-business": p("post-keyword-research", "A magnifying glass and a pen on an open book beside a small globe"),
  "which-social-media-platforms-for-small-business": p("post-social-platforms", "Hands holding a phone to photograph plates of food on a cafe table"),
  "how-to-track-where-leads-come-from": p("post-lead-tracking", "A laptop on a desk showing charts and graphs"),
  "how-to-write-a-service-page": p("post-service-page", "A fountain pen writing on lined paper"),
  "how-to-set-a-google-ads-budget": p("post-ads-budget", "Letter tiles spelling digital marketing on a wooden table"),
  "how-to-respond-to-negative-reviews": p("post-negative-reviews", "The Google search page open on a screen"),
  "google-ads-negative-keywords": p("post-negative-keywords", "A laptop on a glass desk showing an analytics dashboard"),
  "core-web-vitals-for-small-business": p("post-core-web-vitals", "Lines of code on a dark screen"),
  "when-does-a-small-business-need-a-crm": p("post-crm", "Paper notes pinned to a gray board"),
  "small-business-marketing-audit": p("post-marketing-audit", "A phone showing Google search results for analytics"),
  "short-video-for-small-business": p("post-short-video", "A video camera filming an interview in a library"),
  "90-day-marketing-plan-for-small-business": p("post-90-day-plan", "Two blank sticky notes, one orange and one yellow, on a white surface"),
  "small-business-brand-style-guide": p("post-brand-guide", "Design magazines and paper sample books laid out on a white table"),
  "how-to-write-title-tags-and-meta-descriptions": p("post-title-tags", "People sketching page layouts on paper with sticky notes beside a laptop"),
    "google-ads-vs-seo-for-small-business": p("post-ads-vs-seo", "A person searching on a smartphone at a cafe table"),
    "local-seo-checklist-for-small-businesses": p("post-local-seo", "A glowing neon open sign in a shop window"),
    "how-much-does-digital-marketing-cost-for-a-small-business": p("post-marketing-cost", "A calculator, an open notebook and a laptop on a desk"),
    "bring-your-website-and-marketing-into-one-plan": p("post-connected-plan", "Hands arranging sticky notes into a plan"),
    "a-recognizable-brand-voice-needs-practical-rules": p("post-brand-voice", "A person writing on a laptop by a window"),
    "connect-campaigns-to-useful-landing-pages": p("post-campaign-landing", "A laptop showing a landing page"),
    "build-a-sustainable-social-content-rhythm": p("post-social-rhythm", "An open planner with a monthly calendar"),
    "seo-starts-with-customer-questions": p("post-customer-questions", "A business owner talking with a customer over a laptop"),
    "a-better-website-starts-with-a-clearer-brief": p("post-website-brief", "A hand sketching website wireframes on paper"),
  } as Record<string, Picture>,
};

/** File names of the generated pictures of the first version. */
const GENERATED = /^(service-[a-z-]+-(paertner|studio)|digital-(brand|paid|search|social|web)|blog-[a-z-]+|paertner-atmosphere-poster|project-[a-z0-9-]+)(-\d+)?\.(webp|png|jpe?g)$/i;

/** The editor's own image when there is one, otherwise the stock picture. */
export function picture(image: CmsImage, fallback: Picture): Picture {
  if (image && typeof image === "object" && image.url) {
    const name = image.filename || image.url.split("/").pop()?.split("?")[0] || "";
    if (!GENERATED.test(name)) return { src: image.url, alt: image.alt || fallback.alt };
  }
  return fallback;
}

export const servicePicture = (s: { slug: string; image?: CmsImage }) => picture(s.image, stock.services[s.slug] ?? stock.intro[0]);
export const postPicture = (post: { slug: string; image?: CmsImage }) => picture(post.image, stock.posts[post.slug] ?? stock.book);
/** The photo of a place when it has one, otherwise of its region, read from the end of its address (arlington-va, washington-dc). */
export const localPicture = (slug: string) => stock.places[slug] ?? stock.areas[slug.slice(-2).toUpperCase()] ?? stock.areas.VA;

/**
 * Every service-in-area page, ZIP page and the areas page has a cover of its own (stock-covers.json: file name and alt text).
 * A page without one falls back to the photo of its place.
 */
const cover = (name: string): Picture | undefined => ((covers as Record<string, string>)[name] ? p(name, (covers as Record<string, string>)[name]) : undefined);
const COVER_KEY: Record<string, string> = { "websites-web-apps": "web", seo: "seo", "social-media": "social", "paid-media": "ads", "brand-content": "brand", "business-analysis": "ba", "custom-software": "cs" };
export const pairPicture = (service: string, area: string) => cover("sa-" + COVER_KEY[service] + "-" + area) ?? localPicture(area);
export const zipPicture = (zip: string, area: string) => cover("zip-" + zip) ?? localPicture(area);
export const areasHubPicture = () => cover("areas-hub") ?? stock.areas.DC;
