/**
 * Every service has a page for every area in area-pages.ts, at /services/<service>/<area>.
 * Digital marketing keeps its own area template and SEO keeps its four hand-written local pages; every other
 * combination is rendered by components/ServiceAreaPage.tsx from the service's own copy (paertner Dashboard and
 * service-seo.ts), the area's copy (area-pages.ts) and one paragraph written for that service in that place (below).
 */
import { AREA_PAGES, type AreaPage } from "@/lib/area-pages";
import { localPage } from "@/lib/local-pages";

export const serviceAreaPath = (service: string, area: string) => "/services/" + service + "/" + area;

/** True when the generic template renders this pair (not a hand-written digital marketing or local SEO page). */
export const isGenericPair = (service: string, area: string) => service !== "digital-marketing" && !(service === "seo" && localPage(area));

/** How the service is named inside a sentence and in a heading about a place. */
export const SERVICE_WORDS: Record<string, { name: string; heading: string; title: string }> = {
  "websites-web-apps": { name: "web design and development", heading: "Web design and development", title: "Web design and development" },
  seo: { name: "SEO", heading: "SEO services", title: "SEO services" },
  "social-media": { name: "social media management", heading: "Social media management", title: "Social media management" },
  "paid-media": { name: "paid advertising", heading: "Paid advertising management", title: "Google Ads and paid advertising" },
  "brand-content": { name: "branding and content", heading: "Branding and content production", title: "Branding and content production" },
  "custom-software": { name: "custom software", heading: "Custom software development", title: "Custom software and CRM development" },
  "business-analysis": { name: "business analysis", heading: "Business analysis services", title: "Business analysis services" },
  "digital-marketing": { name: "digital marketing", heading: "Digital marketing services", title: "Digital marketing" },
};

/** What the service has to do in this particular place. One paragraph per pair, written by hand. */
export const LOCAL_ANGLE: Record<string, Record<string, string>> = {
  "websites-web-apps": {
    "arlington-va": "A website in Arlington usually has one of two jobs. For the firms between Rosslyn and Ballston it has to explain a specialist service to a careful buyer. For a studio or restaurant in Clarendon it has to load fast on a phone and get someone through the door tonight.",
    "alexandria-va": "An Old Town shop needs a site that works for a visitor planning a day on King Street. A firm in Carlyle needs one that reads well to a client checking credentials. We settle which of those the site is for before any design starts.",
    "fairfax-va": "Fairfax customers choose from a search result and then drive. A website here has to show the towns you serve, what the job involves and how to reach you, on a phone, in the first screen.",
    "falls-church-va": "In a small city where people prefer to buy locally, a website is often the first proof that a business is real, open and nearby. Clear hours, real photos and an easy way to book matter more than effects.",
    "mclean-tysons-va": "Buyers in Tysons research before they reply, and customers in McLean expect polish. A dated or slow site costs trust quickly in both places, so the work is as much about content and credibility as about layout.",
    "reston-va": "Many Reston companies sell technical services, and their websites describe them in language only insiders follow. The task is usually clarity: what you do, for whom, with proof, on pages a buyer can find.",
    "washington-dc": "A DC website often speaks to two audiences: people a few blocks away and members, donors or clients across the country. We plan the structure so each finds its part quickly.",
    "bethesda-md": "Bethesda customers read the details. A practice or life science company here needs pages that state credentials, services and what happens next in plain terms, because vague claims get noticed.",
    "silver-spring-md": "Silver Spring covers a wide area, so a website should say exactly which part you serve. For restaurants and services, pages that are easy to use on a phone and match what Maps shows do most of the work.",
    "rockville-md": "A biotechnology firm on the I-270 corridor needs a site that makes a complex offer easy to follow. A business on Rockville Pike needs one that wins a quick comparison. The build differs, and we plan for the one you are.",
  },
  seo: {
    "falls-church-va": "Search in Falls Church is split by the city line. People look for a business in the Little City, in Seven Corners or in Bailey's Crossroads, and each name returns different results. We decide which of those places your pages and profile should speak to.",
    "mclean-tysons-va": "Tysons searches are often for specialist business services, with few searches and high value each. McLean searches are local and comparison-led. The keyword plan for one does not suit the other.",
    "reston-va": "Reston companies are often invisible for the problems they solve, because their pages name products instead of the questions buyers type. Local services around the village centers compete in Maps, where the profile and reviews decide.",
    "bethesda-md": "People in Bethesda search with care: a specialty, a credential, a neighborhood. Pages that answer those specific searches, and a complete profile with current reviews, do more than broad terms.",
    "silver-spring-md": "A search for a business in Silver Spring can mean downtown, Wheaton or White Oak. Being precise about the places you serve, on the site and in the Google Business Profile, is the first step here.",
    "rockville-md": "Rockville has two search markets. Specialist firms need to be found for technical terms with few searches. Businesses along the Pike compete for busy local terms where reviews and distance count.",
  },
  "social-media": {
    "arlington-va": "Arlington is young and lives on its phone. Studios, restaurants and shops in Clarendon and Ballston are found on Instagram as often as on Google, while the firms along the corridor are judged on LinkedIn.",
    "alexandria-va": "Old Town and Del Ray photograph well, and visitors plan with Instagram before they arrive. Firms in Carlyle need a steadier, professional presence. The platforms and the tone differ for each.",
    "fairfax-va": "In a spread-out market, social media keeps a local business in front of the suburbs it serves between jobs. Facebook and neighborhood groups still carry weight with homeowners here.",
    "falls-church-va": "A community that likes to buy locally follows its local businesses. Regular, real posts from the shop or the kitchen go further in Falls Church than polished campaigns.",
    "mclean-tysons-va": "For Tysons firms the platform is usually LinkedIn, where posts from people travel further than posts from a company page. For McLean practices and home services, a tidy and current presence signals care.",
    "reston-va": "Reston's technology and contracting firms recruit and sell through LinkedIn. Restaurants and services around Reston Town Center and the village centers rely on Instagram and Facebook to reach residents and office workers.",
    "washington-dc": "DC organizations often speak to a national audience and a neighborhood at once. We separate the two: a content plan for members and supporters, and local posts for people nearby.",
    "bethesda-md": "Restaurants, boutiques and studios around Bethesda Row are discovered on Instagram. Practices and science companies use social media more quietly, to show who they are and answer common questions.",
    "silver-spring-md": "Silver Spring has many distinct communities, and businesses that speak directly to one of them do well. Social media is where that happens, especially for restaurants and local services.",
    "rockville-md": "Along Rockville Pike, social media helps a business stand out from the dozen similar ones on the same road. For life science firms it is mainly LinkedIn, used for hiring and credibility.",
  },
  "paid-media": {
    "arlington-va": "Clicks in Arlington are contested by DC advertisers as well as local ones, so targeting matters. We keep campaigns to the neighborhoods and searches that match your customers.",
    "alexandria-va": "A campaign for Old Town visitors and one for Carlyle office clients should not share a budget or a landing page. We split them so each can be judged on its own results.",
    "fairfax-va": "Fairfax customers come from a wide ring of suburbs. Paid search lets a business appear in the towns it serves but has no address in, which a map listing alone cannot do.",
    "falls-church-va": "The Falls Church postal area crosses into Fairfax County. Ads can be limited to the ZIP codes you want, so a small budget is not spread across places you do not serve.",
    "mclean-tysons-va": "Business to business clicks around Tysons are expensive and sales take time. Campaigns here need tight search terms, a landing page that earns the enquiry and tracking that follows a lead past the form.",
    "reston-va": "For a technical service, a handful of precise search terms beats a broad campaign. For a local business near Reston Town Center, ads timed to office hours and evenings reach the daytime population.",
    "washington-dc": "DC is one of the more competitive ad markets in the region. We start narrow: one service, defined neighborhoods or a defined national audience, and widen only when the numbers support it.",
    "bethesda-md": "Bethesda customers compare before they call, so the page behind the ad carries as much weight as the ad. We plan both together, with credentials and reviews where they can be seen.",
    "silver-spring-md": "Because Silver Spring is so spread out, location targeting does much of the work. Ads can run for downtown, Wheaton or White Oak separately, with wording that fits each.",
    "rockville-md": "On Rockville Pike many similar businesses bid on the same searches. A clear offer and a page for that one service decide who gets the call. Specialist firms use paid search to reach a small, defined set of buyers.",
  },
  "brand-content": {
    "arlington-va": "New companies in Ballston and Crystal City need to look credible within weeks. Established firms need content that explains what they do without jargon. Local businesses need photos and words that sound like them.",
    "alexandria-va": "In Old Town a brand competes with a street full of character, so it has to be distinct and consistent from the sign to the feed. Professional firms in Carlyle need a voice that is clear and exact.",
    "fairfax-va": "For home services, clinics and professional firms in Fairfax, a brand is mostly trust: the same name, look and promise on the van, the website and the profile, with content that answers real questions.",
    "falls-church-va": "Businesses in the Little City trade on being known. A brand here should feel personal and local, and the content should show the people and the place.",
    "mclean-tysons-va": "This is a market that reads polish as competence. Messaging, design and written content have to hold up in front of executives in Tysons and households in McLean.",
    "reston-va": "Reston firms often have strong work and a weak explanation of it. Brand and content work here usually means plain messaging, case studies and articles that show expertise.",
    "washington-dc": "Associations, nonprofits and firms in DC publish constantly. A clear voice and a planned set of content keep that output consistent and worth reading.",
    "bethesda-md": "Readers in Bethesda notice vague claims. Content for a practice or a science company has to be accurate, specific and easy to read, with a brand that looks as careful as the work.",
    "silver-spring-md": "Silver Spring businesses often serve a particular community. Brand and content that speak to that community directly work better than a general message for everyone.",
    "rockville-md": "Biotechnology and technology firms on the I-270 corridor need content that is correct and still readable by a buyer who is not a specialist. Businesses on the Pike need a brand that is remembered after one drive past.",
  },
  "custom-software": {
    "arlington-va": "Firms between Rosslyn and Ballston often track clients, proposals and deadlines across spreadsheets and inboxes. A CRM or an internal tool built around that work puts it in one place.",
    "alexandria-va": "Shops and firms in Old Town and Carlyle tend to run bookings, orders and client records in separate tools. One system built for the way the business works removes the copying between them.",
    "fairfax-va": "Service companies in Fairfax handle leads, quotes, scheduling and follow-up every day. A custom CRM keeps each job on one record from the first call to the invoice.",
    "falls-church-va": "A small team in Falls Church does not need a large software package. A focused tool for one job, such as bookings, quotes or a customer list, is usually enough and can be built as a single task.",
    "mclean-tysons-va": "Companies in Tysons often pay for enterprise software and still export to spreadsheets. A dashboard or an integration built on top of the systems they already have closes that gap.",
    "reston-va": "Technology and contracting firms in Reston know what they want from a tool and rarely have spare developers for internal work. We build the internal tool while their own team stays on client projects.",
    "washington-dc": "Associations and nonprofits in DC manage members, donors and events. A portal or CRM shaped around those records saves staff time that general software does not.",
    "bethesda-md": "Practices and life science companies in Bethesda handle sensitive records and strict procedures. Custom software lets the tool follow the procedure, with access limited to the people who need it.",
    "silver-spring-md": "Businesses in Silver Spring often grow with tools added one at a time. Automations and integrations connect them, so the same information is entered once.",
    "rockville-md": "Companies along the I-270 corridor sell specialist services with long sales cycles. A CRM built around their own stages shows where each opportunity stands.",
  },
  "business-analysis": {
    "arlington-va": "Contractors and technology firms between Rosslyn and Ballston often start new products and systems under time pressure. Agreed requirements and a mapped process before development save rework later.",
    "alexandria-va": "Associations and professional firms in Alexandria run on member and client processes that grew over years. Mapping them and writing down what a new system must do comes before choosing one.",
    "fairfax-va": "Growing service companies in Fairfax reach a point where scheduling, quoting and follow-up no longer fit in one person's head. Business analysis documents how the work flows and what a tool must do.",
    "falls-church-va": "A small business that is adding staff or a second location needs its ways of working written down. We map the current process and agree the next one with the people who do the work.",
    "mclean-tysons-va": "Projects in Tysons usually involve several decision makers. Clear requirements, acceptance criteria and a prioritized backlog give them one document to agree on before money is spent on development.",
    "reston-va": "Reston's technology and contracting firms build systems for demanding clients. A structured review of requirements and process helps a team start development with fewer open questions.",
    "washington-dc": "Nonprofits and associations in DC often replace a membership, donation or case system with many stakeholders involved. We gather their needs and turn them into requirements a vendor can deliver against.",
    "bethesda-md": "Practices and life science companies in Bethesda work under rules that a new process has to respect. We document the workflow, the business rules and the acceptance criteria before any build.",
    "silver-spring-md": "Nonprofits, media companies and service businesses in Silver Spring often run on tools added one at a time. A process review shows what to keep, what to connect and what to replace.",
    "rockville-md": "Companies on the I-270 corridor turn research and specialist services into products. Business analysis sets out who the users are, what they need and what the first release should contain.",
  },
};

export const angleFor = (service: string, area: AreaPage) => LOCAL_ANGLE[service]?.[area.slug] ?? "";

/** Every generic pair, for the sitemap and static params. */
export const GENERIC_PAIRS = Object.keys(LOCAL_ANGLE).flatMap((service) => AREA_PAGES.filter((a) => isGenericPair(service, a.slug)).map((a) => ({ service, area: a.slug })));
