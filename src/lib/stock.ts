/**
 * Stock photography (Unsplash, credits in public/images/stock/CREDITS.md). The pictures that shipped with the first
 * version of the site were generated; those files are recognized by name and replaced here, so an image an editor
 * uploads later in paertner Dashboard still wins.
 */
export type Picture = { src: string; alt: string };
type CmsImage = { url?: string | null; alt?: string | null; filename?: string | null } | number | null | undefined;

const p = (name: string, alt: string): Picture => ({ src: `/images/stock/${name}.webp`, alt });

export const stock = {
  hero: p("hero", "A marketing team planning a campaign around a table in a studio office"),
  cta: p("cta", "A business owner smiling while reviewing a plan on a tablet"),
  studio: p("studio", "The team at work in a studio with warm wooden shelves"),
  book: p("book", "Notes being written in a notebook beside a laptop"),
  intro: [
    p("intro-team", "Four colleagues working on laptops at a shared wooden table"),
    p("intro-studio", "People reviewing work on screens in a studio"),
    p("intro-meeting", "A small team talking through ideas in a meeting room"),
  ],
  services: {
    "business-analysis": p("service-business-analysis", "A team mapping a process with sticky notes on a table"),
    "digital-marketing": p("service-digital-marketing", "Two marketers planning a strategy on a chalkboard"),
    "websites-web-apps": p("service-websites-web-apps", "A laptop showing website code on a desk"),
    seo: p("service-seo", "A screen with search and traffic charts"),
    "social-media": p("service-social-media", "A phone on a tripod recording content for social media"),
    "paid-media": p("service-paid-media", "A laptop showing an advertising performance dashboard"),
    "brand-content": p("service-brand-content", "A camera filming an interview for brand content"),
  } as Record<string, Picture>,
  posts: {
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
