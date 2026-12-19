/** Local landing pages for the SEO service. Each area has its own copy: nothing here is generated from a template sentence. */
export type LocalPage = {
  slug: string;
  place: string;
  /** schema.org type and name of the area served. */
  area: { type: "City" | "AdministrativeArea"; name: string };
  title: string;
  description: string;
  intro: string;
  /** Where Paertner is in relation to the area. */
  base: string;
  market: { heading: string; paragraphs: string[] };
  focus: { title: string; body: string }[];
  neighborhoods: string[];
  example: string;
  faqs: { question: string; answer: string }[];
};

const QUOTE = "It depends on the size of the site, the competition and how much content is needed. Choose a package on the quote page to see an estimate, then book a free 30 minute call. The plan and the price are agreed before any work starts.";

export const LOCAL_PAGES: LocalPage[] = [
  {
    slug: "arlington-va",
    place: "Arlington, VA",
    area: { type: "AdministrativeArea", name: "Arlington, Virginia" },
    title: "SEO company in Arlington, VA: local SEO services",
    description: "Local SEO for Arlington, VA businesses from a team based in Arlington: Google Business Profile, neighborhood pages, technical fixes and clear reporting.",
    intro: "Paertner is based in Arlington. We help local businesses show up when people nearby search for what they sell, in Google Search, in Maps and in AI answers.",
    base: "Arlington is our home base, so this is the market we know best.",
    market: {
      heading: "How local search works in Arlington",
      paragraphs: [
        "Arlington is small on the map and dense on the ground. People rarely search for a business in \"Arlington\" as a whole. They search by neighborhood or by Metro stop: a dentist in Ballston, a gym in Clarendon, a restaurant near Crystal City. A business that only mentions Arlington once in its footer misses most of those searches.",
        "The county also sits a short ride from Washington, DC, so Arlington businesses compete with DC results for the same customers, and many residents are new to the area and rely on Google to choose. Reviews, accurate hours and a complete Google Business Profile decide more visits here than in places where people already know the local names.",
      ],
    },
    focus: [
      { title: "Neighborhood relevance", body: "Service pages and profile details that name the parts of Arlington you really serve, written for people, not stuffed with place names." },
      { title: "Google Business Profile", body: "The right primary category, complete services, current photos and regular updates, so the profile competes in the map results." },
      { title: "Reviews", body: "A simple, rule-following way to ask every customer, and replies to each review. Newcomers read them before anything else." },
      { title: "A site that works on a phone", body: "Most local searches here happen on the move. Fast pages, a number that dials and a short form turn a search into a call." },
    ],
    neighborhoods: ["Clarendon", "Ballston", "Rosslyn", "Courthouse", "Virginia Square", "Crystal City", "Pentagon City", "Shirlington", "Columbia Pike", "Lyon Park"],
    example: "A fitness studio near the Clarendon Metro could start with a corrected profile category, class pages that answer what people ask before joining, and a steady request for reviews after the first month of membership.",
    faqs: [
      { question: "Do you only work with businesses in Arlington?", answer: "No. We are based in Arlington and work with businesses across Northern Virginia, Washington, DC and the rest of the United States. Local SEO is done remotely, with calls by video." },
      { question: "My business serves customers at their homes across Arlington. Can local SEO still work?", answer: "Yes. A service-area business hides its address on the Google Business Profile and lists the areas it serves. The website then carries the local detail, with pages for the main services and the parts of the county you cover." },
      { question: "How long before an Arlington business sees results from SEO?", answer: "Profile fixes can show within weeks. Steady growth in calls and enquiries from search usually takes three to six months, longer in crowded categories such as restaurants, dental and legal. Rankings are never guaranteed." },
      { question: "How much does local SEO cost?", answer: QUOTE },
    ],
  },
  {
    slug: "alexandria-va",
    place: "Alexandria, VA",
    area: { type: "City", name: "Alexandria, Virginia" },
    title: "SEO company for Alexandria, VA: local SEO services",
    description: "Local SEO for Alexandria, VA businesses: Google Business Profile, pages for Old Town, Del Ray and the West End, technical fixes and clear reporting.",
    intro: "We help Alexandria businesses get found by the two audiences the city has: the people who live there and the visitors who come for Old Town.",
    base: "Our team is based next door in Arlington and works with Alexandria businesses remotely, with calls by video.",
    market: {
      heading: "How local search works in Alexandria",
      paragraphs: [
        "Alexandria has two search markets in one city. Around King Street and the waterfront, visitors search on their phones for somewhere to eat, shop or stay, often the same day. In Del Ray, Carlyle, Potomac Yard and the West End, residents search for the services they will use for years: a dentist, a contractor, a daycare, an accountant.",
        "The two need different things. Visitors respond to photos, hours, menus and reviews on the Google Business Profile. Residents compare websites, read about the service in detail and look for signs that a business is established. A plan that treats Alexandria as one audience usually serves neither well.",
      ],
    },
    focus: [
      { title: "The right audience first", body: "We agree whether visitors, residents or both matter most to your revenue, and build the plan around that." },
      { title: "A complete, current profile", body: "Hours that are right on holidays and event weekends, real photos, and menus or service lists that match the website." },
      { title: "Pages for the areas you serve", body: "Clear pages for Old Town, Del Ray, the West End or the wider city, each with something real to say." },
      { title: "Listings that agree", body: "The same name, address and number on Google, Yelp, Apple Maps and the directories that matter to your trade." },
    ],
    neighborhoods: ["Old Town", "Del Ray", "Carlyle", "Eisenhower", "Potomac Yard", "Rosemont", "Seminary Hill", "West End", "Arlandria", "North Ridge"],
    example: "A home services company working across Alexandria could start with a service-area profile, one page per main service, and short pages for the West End and Del Ray that show real jobs completed there.",
    faqs: [
      { question: "Is Paertner located in Alexandria?", answer: "No. We are based in Arlington, next to Alexandria. We work with Alexandria businesses remotely and meet by video call." },
      { question: "My shop is in Old Town. Should I target visitors or locals?", answer: "Usually both, in different ways. The Google Business Profile, photos and reviews win visitors who search on the day. The website and its content win residents who come back. We look at your sales to decide where to start." },
      { question: "Can you help a business that serves both Alexandria and Arlington?", answer: "Yes. That is common. A service-area profile covers both, and the website carries separate, honest pages for each area you serve." },
      { question: "How much does local SEO cost?", answer: QUOTE },
    ],
  },
  {
    slug: "fairfax-va",
    place: "Fairfax, VA",
    area: { type: "AdministrativeArea", name: "Fairfax County, Virginia" },
    title: "SEO company for Fairfax, VA: local SEO services",
    description: "Local SEO for businesses in Fairfax City and Fairfax County, VA: service-area setup, town pages, Google Business Profile and clear reporting.",
    intro: "We help businesses in Fairfax City and across Fairfax County get found by customers who search by town, by service and by drive time.",
    base: "Our team is based in Arlington and works with Fairfax businesses remotely, with calls by video.",
    market: {
      heading: "How local search works in Fairfax",
      paragraphs: [
        "\"Fairfax\" means two things: the City of Fairfax and the much larger county around it, with Tysons, Reston, Vienna, Chantilly, Centreville, Annandale and Springfield. Customers search by their own town, not by the county, and Google shows them businesses close to where they are. A company that says only \"Fairfax\" is invisible to someone searching in Reston.",
        "The county is spread out and most customers drive, so many businesses here travel to the customer: contractors, cleaners, landscapers, home repair. For them the service area and the pages behind it matter more than a storefront address. Homeowners in Fairfax also research before they call, which rewards detailed service pages and a steady record of reviews.",
      ],
    },
    focus: [
      { title: "Service-area setup done right", body: "A Google Business Profile that lists the towns you really cover, within Google's rules, with no fake addresses." },
      { title: "Town pages with substance", body: "Pages for the towns that bring you work, each with real projects, photos and the questions customers there ask." },
      { title: "Service pages that answer", body: "One page per service with what is included, price ranges where you can share them, and what happens after the call." },
      { title: "Reviews that mention the job", body: "A simple request after each job. Reviews that describe the work and the town help both ranking and trust." },
    ],
    neighborhoods: ["City of Fairfax", "Tysons", "Vienna", "Reston", "Herndon", "Chantilly", "Centreville", "Burke", "Annandale", "Springfield"],
    example: "A remodeling contractor based in Chantilly could start with a corrected service area, pages for kitchens and bathrooms with finished projects, and town pages for Vienna and Reston where most past jobs were done.",
    faqs: [
      { question: "Do you cover Fairfax City or Fairfax County?", answer: "Both. The plan follows where your customers are, which for most businesses means a handful of towns in the county, not the whole of it." },
      { question: "Should I create a page for every town in Fairfax County?", answer: "No. Pages that only swap the town name do not help and can hurt. We build pages for the towns where you have real work to show, and add more as you grow." },
      { question: "I work from home and have no storefront. Can I rank in Google Maps?", answer: "Yes. A service-area business can verify a profile with its address hidden and appear in map results for the areas it serves. Distance from your base still counts, so the website does the rest of the work." },
      { question: "How much does local SEO cost?", answer: QUOTE },
    ],
  },
  {
    slug: "washington-dc",
    place: "Washington, DC",
    area: { type: "City", name: "Washington, DC" },
    title: "SEO company for Washington, DC: local SEO services",
    description: "Local SEO for Washington, DC businesses: neighborhood pages, Google Business Profile, technical fixes and content for one of the most competitive markets.",
    intro: "We help Washington, DC businesses compete in one of the most crowded local search markets in the country, one neighborhood and one service at a time.",
    base: "Our team is based across the Potomac in Arlington and works with DC businesses remotely, with calls by video.",
    market: {
      heading: "How local search works in Washington, DC",
      paragraphs: [
        "In most categories DC has more businesses per block than its suburbs, and national brands and agencies compete for the same searches. Ranking for a broad term such as \"lawyer in DC\" takes years. Ranking for a specific service in a specific neighborhood is realistic much sooner, and those searches come from people ready to act.",
        "People in DC search by neighborhood and by Metro station, and the quadrant matters: an address in Northwest and the same street in Southeast are different places. Many customers are professionals new to the city who compare several options, read reviews closely and expect to book online. Associations, firms and nonprofits here also sell to a national audience, so local and national SEO often run side by side.",
      ],
    },
    focus: [
      { title: "Specific before broad", body: "We start with the services and neighborhoods where you can win within months, and build toward the broad terms from there." },
      { title: "Accurate location data", body: "The full address with its quadrant, the same on your site, your profile and every listing, so Google and customers find the right door." },
      { title: "Content that earns trust", body: "Detailed service pages and guides that answer what careful buyers ask before they contact anyone." },
      { title: "Local and national together", body: "For organizations that serve clients beyond DC, one plan covers both, so the two efforts support each other." },
    ],
    neighborhoods: ["Dupont Circle", "Capitol Hill", "Georgetown", "Shaw", "Navy Yard", "Adams Morgan", "Logan Circle", "Columbia Heights", "Foggy Bottom", "H Street"],
    example: "A physical therapy clinic near Dupont Circle could start with pages for the conditions it treats most, online booking linked from its profile, and a request for a review after each completed course of treatment.",
    faqs: [
      { question: "Is Paertner located in Washington, DC?", answer: "No. We are based in Arlington, Virginia, across the river from DC. We work with DC businesses remotely and meet by video call." },
      { question: "Can a small business really compete in DC search results?", answer: "Yes, by being specific. Small businesses win searches that name a service and a neighborhood, where a complete profile, good reviews and a focused page beat a larger competitor's general one." },
      { question: "We serve clients nationwide from DC. Do we need local SEO?", answer: "Often a little of both. A correct local presence supports trust and brand searches, while the main effort goes into national content and technical SEO. We set the balance from where your clients come from." },
      { question: "How much does local SEO cost?", answer: QUOTE },
    ],
  },
];

export const localPage = (slug: string) => LOCAL_PAGES.find((p) => p.slug === slug);
export const localPath = (p: { slug: string }) => "/services/seo/" + p.slug;
