/**
 * Search wording for each service page: the plain name people type into a search engine (the page's main heading and
 * title), a description for results, and questions with direct answers. The poetic line of each service stays on the
 * page as its second line. An SEO title or description typed in paertner Dashboard wins over these.
 */
export type ServiceSeo = { heading: string; title: string; description: string; faqs: { question: string; answer: string }[] };

const QUOTE = "It depends on what you need and how much work is involved. Tell us on the quote page and we reply by email within one business day. The plan and the price are agreed with you before any work starts.";

export const serviceSeo: Record<string, ServiceSeo> = {
  "digital-marketing": {
    heading: "Digital marketing services",
    title: "Digital marketing services for growing businesses",
    description: "One connected plan for search, social media, paid ads and your website. Paertner plans, produces and measures digital marketing for local and growing businesses.",
    faqs: [
      { question: "What does a digital marketing plan include?", answer: "Audience and competitor research, a channel and content strategy, campaign creative direction, and measurement. Each channel gets a clear job, so your website, search, social media and ads work toward the same goal." },
      { question: "Can you manage only one channel?", answer: "Yes. You can start with a single service such as SEO, social media or paid advertising, and add more later. Every plan is scoped with you in a free call." },
      { question: "How much does digital marketing cost?", answer: QUOTE },
      { question: "How do you report results?", answer: "We agree on the events worth measuring at the start, such as calls, form requests and bookings, and report on them on a regular schedule. We do not promise specific rankings or sales figures." },
    ],
  },
  "websites-web-apps": {
    heading: "Web design and development",
    title: "Web design and web app development",
    description: "Fast, search friendly websites and custom web applications. Designed, written and built by Paertner, with content your team can edit and support after launch.",
    faqs: [
      { question: "What kind of websites do you build?", answer: "Service and company websites, landing pages for campaigns, and custom web applications such as client portals, booking tools and internal dashboards. Each site is responsive, accessible and built to be found in search." },
      { question: "Will I be able to edit the website myself?", answer: "Yes. Sites come with a content system, so your team can change text, images, services and blog posts without a developer." },
      { question: "Is SEO included in a new website?", answer: "Yes. Page structure, titles and descriptions, structured data, a sitemap, fast loading and mobile layouts are part of every build." },
      { question: "How much does a website cost?", answer: QUOTE },
    ],
  },
  seo: {
    heading: "SEO services",
    title: "SEO services: local, technical and content SEO",
    description: "Technical fixes, local SEO, Google Business Profile and content built around what your customers search for. Clear reporting and no ranking promises.",
    faqs: [
      { question: "What is included in your SEO service?", answer: "Technical and on-page audits, keyword and search intent research, content strategy and optimization, and search performance reporting. For local businesses this includes the Google Business Profile and local pages." },
      { question: "How long does SEO take to work?", answer: "Search results usually change over months, not days. We agree on what to measure at the start and review it regularly, adjusting priorities as the data comes in. Rankings and traffic are never guaranteed." },
      { question: "Do you help with AI search, such as ChatGPT and Google AI Overviews?", answer: "Yes. We structure pages so both search engines and AI assistants can read them: clear answers to real questions, structured data, and a site that crawlers are allowed to read." },
      { question: "How much does SEO cost?", answer: QUOTE },
    ],
  },
  "social-media": {
    heading: "Social media management",
    title: "Social media management and content",
    description: "Social media strategy, content production and publishing for Instagram, Facebook, TikTok, LinkedIn and YouTube, with a calendar your business can keep up.",
    faqs: [
      { question: "Which platforms do you manage?", answer: "Instagram, Facebook, TikTok, LinkedIn and YouTube. We recommend the platforms where your customers already spend time rather than posting everywhere." },
      { question: "Who creates the content?", answer: "We do. The plan covers themes, post concepts, captions, graphics and short video. You approve the content before it is published." },
      { question: "How often will you post?", answer: "It depends on the plan you choose. We set a rhythm your business can sustain and keep it consistent." },
      { question: "How much does social media management cost?", answer: QUOTE },
    ],
  },
  "paid-media": {
    heading: "Paid advertising management",
    title: "Google Ads and Meta Ads management",
    description: "Paid campaigns on Google, Meta and TikTok where the ad, the audience and the landing page fit together. Tracking is set up first and budget follows the evidence.",
    faqs: [
      { question: "Which ad platforms do you work with?", answer: "Google Ads, Meta (Facebook and Instagram) and TikTok. We help you choose where to start based on your offer and budget." },
      { question: "Is the advertising budget included in your fee?", answer: "No. The ad spend is paid to the platform and scoped separately from our management fee, so you always see what goes where." },
      { question: "Do you build landing pages for campaigns?", answer: "Yes. A campaign needs a page that matches the ad, so we check or build the landing page and the conversion tracking before spending." },
      { question: "How much does ad management cost?", answer: QUOTE },
    ],
  },
  "brand-content": {
    heading: "Branding and content production",
    title: "Brand strategy, photo and video content",
    description: "Positioning, messaging, website copy, and photo and video production. Paertner gives your business a clear story and the content to tell it.",
    faqs: [
      { question: "What do you deliver in a branding project?", answer: "Brand positioning and verbal identity, messaging and website copy, visual campaign concepts, and content systems with creative guidelines your team can keep using." },
      { question: "Do you produce photo and video?", answer: "Yes. A shoot day at your location gives you photos and short videos of your real work, turned into posts and ads." },
      { question: "Can you work with our existing brand?", answer: "Yes. We can sharpen the message and build content on the identity you already have." },
      { question: "How much does content production cost?", answer: QUOTE },
    ],
  },
  "custom-software": {
    heading: "Custom software development",
    title: "Custom software and CRM development",
    description: "Custom CRMs, client portals, booking tools, dashboards and automations built around your process by Paertner. A single project or task, with the price agreed first.",
    faqs: [
      { question: "What kind of software do you build?", answer: "CRM systems for leads and customers, client portals, booking and quoting tools, internal dashboards, operations tools, and automations that connect the tools you already use." },
      { question: "Can it be a single project or a small task?", answer: "Yes. Custom software is ordered as one project or one task, such as a new tool, one feature, or one integration. No monthly plan is needed." },
      { question: "Should we build a custom CRM or buy one?", answer: "A ready-made CRM is usually enough when your process is standard. A custom one makes sense when you keep working around the tool, pay for features you do not use, or need it to connect to your own systems. We tell you which case we think you are in before any build." },
      { question: "Can it connect to the tools we already use?", answer: "Usually, yes. Where a tool offers a way to connect, such as your website forms, email, calendar or accounting software, we link it so information is entered once." },
      { question: "How much does custom software cost?", answer: QUOTE },
    ],
  },
  "business-analysis": {
    heading: "Business analysis services",
    title: "Business analysis for software and process change",
    description: "Stakeholder interviews, process mapping and clear requirements before you build. Paertner turns business goals into a scope your team can deliver.",
    faqs: [
      { question: "When do we need business analysis?", answer: "Before investing in new software, a CRM, automation or a process change. It makes the real problem clear and prevents building the wrong thing." },
      { question: "What do we receive at the end?", answer: "Current and future process maps, business requirements, user stories with acceptance criteria, and a prioritized backlog with a delivery roadmap." },
      { question: "Can you also build the solution?", answer: "Yes. The same team designs and develops websites, web applications, CRM setups and automations, so the analysis carries straight into delivery." },
      { question: "How is business analysis priced?", answer: QUOTE },
    ],
  },
};

export const seoFor = (s: { slug: string; title: string; intro: string }): ServiceSeo =>
  serviceSeo[s.slug] ?? { heading: s.title, title: s.title, description: s.intro, faqs: [] };
