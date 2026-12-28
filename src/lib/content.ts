import { privacyPolicy, websiteTerms } from "./legal.ts";

export const serviceSeeds = [
  {
    title: "Custom software",
    slug: "custom-software",
    short: "Software that fits how you work.",
    intro:
      "CRMs, client portals, booking and quoting tools, dashboards and automations built around your own process. One project or one task, scoped and priced before any work starts.",
    category: "Creation",
    art: "creation",
    number: "08",
    deliverables: [
      "CRM systems for leads, customers and follow-up",
      "Client portals, booking and quoting tools",
      "Internal dashboards and operations tools",
      "Automations and integrations between the tools you already use",
    ],
    approach:
      "We start from the way your team works today. The first version covers the steps that matter most, your team tries it with real work, and we adjust it before adding more.",
    outcome:
      "A tool your team uses every day, with your data in one place and fewer steps done by hand.",
  },
  {
    title: "Business analysis",
    slug: "business-analysis",
    short: "Make the right problem clear.",
    intro:
      "Understand what your business needs before deciding what to build. We connect stakeholder goals, business processes, and product requirements into a practical plan for change.",
    category: "Creation",
    art: "creation",
    number: "07",
    deliverables: [
      "Stakeholder interviews and requirements discovery",
      "Current and future process mapping",
      "Business requirements, user stories, and acceptance criteria",
      "Prioritized backlog and delivery roadmap",
    ],
    approach:
      "We talk with the people doing the work, map the current process, and identify the gaps. Together, we define the desired outcome, compare options, and turn agreed priorities into requirements your team can implement and validate.",
    outcome:
      "A shared understanding of the problem, a clear scope, and documented requirements that help business, design, and development teams move forward together.",
  },
  {
    title: "Digital marketing",
    slug: "digital-marketing",
    short: "Build demand. Make it matter.",
    intro:
      "A connected plan for how your brand is found, understood, and chosen. Strategy, creative, and distribution working toward the same business goal.",
    category: "Marketing",
    art: "attention",
    number: "01",
    deliverables: [
      "Audience and competitor research",
      "Channel and content strategy",
      "Campaign creative direction",
      "Measurement and reporting",
    ],
    approach:
      "We start with the audience and the decision you want them to make. Then we connect the right message, channels, and landing experience into one focused plan.",
    outcome:
      "A clear direction for your marketing, with priorities your team can act on and a way to measure what is working.",
  },
  {
    title: "Websites & web apps",
    slug: "websites-web-apps",
    short: "Make your next move tangible.",
    intro:
      "Distinctive websites and useful web applications. Thoughtfully designed, carefully engineered, and built to keep working after launch.",
    category: "Creation",
    art: "creation",
    number: "02",
    deliverables: [
      "UX strategy and information architecture",
      "Art direction and interface design",
      "Responsive development and CMS",
      "Accessibility, SEO, and launch support",
    ],
    approach:
      "We work from the customer journey outward. Content, interface, motion, and engineering develop together, with real browser testing throughout.",
    outcome:
      "A digital home that feels like your brand, helps visitors take the next step, and gives your team control of its content.",
  },
  {
    title: "SEO",
    slug: "seo",
    short: "Be there when intent appears.",
    intro:
      "Search visibility built on useful content and a healthy website. We connect what people search for to what your business can genuinely offer.",
    category: "Marketing",
    art: "portal",
    number: "03",
    deliverables: [
      "Technical and on-page audits",
      "Keyword and search intent research",
      "Content strategy and optimization",
      "Search performance reporting",
    ],
    approach:
      "We map relevant demand, address technical barriers, and create pages that answer real questions. Progress is reviewed over time, with priorities adjusted as evidence develops.",
    outcome:
      "A stronger foundation for organic discovery and a practical roadmap for long-term search growth.",
  },
  {
    title: "Social media",
    slug: "social-media",
    short: "Turn presence into connection.",
    intro:
      "Social media management and optimization with a recognizable point of view. Content people can recognize, return to, and respond to.",
    category: "Marketing",
    art: "attention",
    number: "04",
    deliverables: [
      "Social strategy and profile optimization",
      "Editorial calendars and content production",
      "Community management guidelines",
      "Channel analysis and reporting",
    ],
    approach:
      "We define what your brand has to say and how it should show up. A repeatable editorial system keeps content consistent while leaving room for timely ideas.",
    outcome:
      "A coherent social presence and a manageable rhythm for building a relationship with your audience.",
  },
  {
    title: "Paid media",
    slug: "paid-media",
    short: "Put intent behind every impression.",
    intro:
      "Paid campaigns where the creative, targeting, and destination make sense together. Built around a clear objective and an honest view of performance.",
    category: "Marketing",
    art: "attention",
    number: "05",
    deliverables: [
      "Campaign planning and account structure",
      "Ad concepts and creative production",
      "Landing page alignment",
      "Testing, optimization, and reporting",
    ],
    approach:
      "We define the conversion, establish tracking, and test a focused set of creative hypotheses. Budget follows what the evidence supports.",
    outcome:
      "An accountable paid media program with clear decisions about what to test, improve, and scale.",
  },
  {
    title: "Brand & content",
    slug: "brand-content",
    short: "Give your business a point of view.",
    intro:
      "Positioning, messaging, and content that make a business easier to understand and harder to confuse with anyone else.",
    category: "Creation",
    art: "creation",
    number: "06",
    deliverables: [
      "Brand positioning and verbal identity",
      "Messaging and website copy",
      "Visual campaign concepts",
      "Content systems and creative guidelines",
    ],
    approach:
      "We find the useful truth at the heart of your offer. Then we shape it into a visual and verbal language that can carry across your website and marketing.",
    outcome:
      "A clear story and a practical creative foundation your business can keep building on.",
  },
];
/** The home headline; the words between asterisks are highlighted. */
export const HERO_TITLE = "Digital marketing and websites for *your next move*";
export const HERO_DESCRIPTION = "SEO, social media, paid ads, content and web development from one team. Tell us what you need and we will plan the next step with you.";
/** The first version's hero copy, replaced once by the lines above when an editor has not changed it. */
export const OLD_HERO = { title: "Open what’s next.", description: "Digital marketing and remarkable websites. Connected by a better way of thinking." };
export const pageSeeds = [
  {
    slug: "services",
    title: "One partner. More possibility.",
    intro:
      "From the way your brand is discovered to the experience it delivers. We connect the work that moves your business forward.",
  },
  {
    slug: "book",
    title: "Let’s open something good.",
    intro:
      "Bring a challenge, a half-formed idea, or a bigger ambition. We will find a useful place to start.",
  },
];
export const siteSeed = {
  contentVersion: 6,
  methodTitle: "Close collaboration. Open possibilities.",
  methodSteps: [
    {
      title: "Find the real question.",
      body: "We get close to your business, your audience, and the opportunity. A useful direction starts with better questions.",
    },
    {
      title: "Make the thinking tangible.",
      body: "Strategy becomes words, images, interfaces, and experiences. We build and refine together, with room for a better idea.",
    },
    {
      title: "Put it into the world.",
      body: "Launch is a starting point. We learn from what happens, improve what matters, and help you make your next move.",
    },
  ],
  principles: [
    {
      title: "Think as a partner.",
      body: "We get close to the business behind the brief. Shared context and honest conversations make the work stronger.",
    },
    {
      title: "Connect the disciplines.",
      body: "Marketing informs the website. The website strengthens the campaign. Each decision should make the next one better.",
    },
    {
      title: "Care about the details.",
      body: "A clear sentence, a considered interaction, a page that works on a phone. Craft is the collection of those decisions.",
    },
    {
      title: "Keep moving forward.",
      body: "We make room to learn. A launch gives us something real to improve, and a new starting point for the next opportunity.",
    },
  ],
  name: "Paertner",
  tagline: "Marketing meets making.",
  heroTitle: HERO_TITLE,
  heroDescription: HERO_DESCRIPTION,
  introTitle: "A strong idea deserves a world around it.",
  introBody:
    "The story, the strategy, the website, the campaign. When they work together, your business moves forward. We are Paertner, a creative digital agency connecting marketing and making.",
  convergenceTitle: "Two disciplines. One direction.",
  convergenceBody:
    "We connect the people who build your presence with the people who bring it to the world. Shared thinking, from first idea to next opportunity.",
  workTitle: "A few possible futures.",
  workDescription:
    "Selected work across websites, product interfaces, brand campaigns, and search.",
  studioTitle: "Good things happen between us.",
  studioBody:
    "Paertner is built around a simple belief: the best work happens when strategy and craft share the same table. We bring marketing and digital creation into one conversation, from the first question to the final detail.",
  ctaTitle: "Your next chapter starts with a conversation.",
  ctaBody:
    "Bring a challenge, a half-formed idea, or a bigger ambition. We will find a useful place to start.",
  email: "hello@paertner.com",
  bookingURL: "",
  allowIndexing: true,
  nav: [
    { label: "Services", href: "/services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/book" },
  ],
  faqs: [
    {
      question: "What can we work on together?",
      answer:
        "We connect digital marketing with website and web application creation. We can work on a focused project or help shape a broader program across strategy, SEO, social media, paid campaigns, and digital experiences.",
    },
    {
      question: "Do we need a finished brief?",
      answer:
        "No. Bring the business challenge and what you know so far. We can help define the scope, identify priorities, and agree on what a useful first phase looks like.",
    },
    {
      question: "Can you work with our existing team?",
      answer:
        "Yes. We can collaborate with your in-house team or other partners, with responsibilities and decision-making agreed at the beginning.",
    },
    {
      question: "What happens after the first conversation?",
      answer:
        "We clarify the goals, review the scope, and propose a practical path forward. The first conversation is about fit and understanding the work.",
    },
  ],
  privacy: privacyPolicy,
  terms: websiteTerms,
};
export type Service = (typeof serviceSeeds)[number] & {
  id: number;
  image?: Media | null;
  seoTitle?: string;
  seoDescription?: string;
  seoImage?: Media | null;
  canonicalURL?: string;
  noIndex?: boolean;
};
export type Site = typeof siteSeed & { id: number; updatedAt?: string; heroPoster?: Media | null; studioImage?: Media | null; socialImage?: Media | null };
export type Media = {
  id: number;
  url?: string;
  filename?: string;
  alt?: string;
  width?: number;
  height?: number;
};
