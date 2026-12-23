/**
 * Area pages for the digital marketing service: Washington, DC, Northern Virginia and Maryland.
 * Each area has its own copy; nothing here is generated from a template sentence. ZIP codes are the
 * main delivery ZIP codes of each place (checked 2026-12-23), not every code the Postal Service lists.
 */
export type AreaPage = {
  slug: string;
  place: string;
  state: "DC" | "VA" | "MD";
  /** schema.org type and name of the area served. */
  area: { type: "City" | "AdministrativeArea"; name: string };
  title: string;
  description: string;
  intro: string;
  /** Where Paertner is in relation to the area. */
  base: string;
  market: { heading: string; paragraphs: string[] };
  /** Who we work with there: startups, established companies, local businesses. */
  who: { title: string; body: string }[];
  neighborhoods: string[];
  zips: string[];
  example: string;
  faqs: { question: string; answer: string }[];
  /** The local SEO page for the same area, when there is one. */
  seoSlug?: string;
};

export const STATES: { key: AreaPage["state"]; name: string }[] = [
  { key: "VA", name: "Northern Virginia" },
  { key: "DC", name: "Washington, DC" },
  { key: "MD", name: "Maryland" },
];

const COST = "It depends on which services you need and how much work each month involves. Choose a package on the quote page to see an estimate, then book a free 30 minute call. The plan and the price are agreed before any work starts.";
const REMOTE = "We work remotely and meet by video call, so the work is the same wherever your office is.";

export const AREA_PAGES: AreaPage[] = [
  {
    slug: "arlington-va",
    place: "Arlington, VA",
    state: "VA",
    area: { type: "AdministrativeArea", name: "Arlington, Virginia" },
    title: "Digital marketing agency in Arlington, VA",
    description: "Digital marketing in Arlington, VA from a team based in Arlington: SEO, social media, paid ads, content and websites for startups, companies and local businesses.",
    intro: "Paertner is based in Arlington. One team plans and runs your search, social media, advertising, content and website, for a new company in Ballston or a shop on Columbia Pike.",
    base: "Arlington is our home base, so this is the market we know best.",
    market: {
      heading: "Marketing a business in Arlington",
      paragraphs: [
        "Arlington packs several markets into 26 square miles. The Rosslyn to Ballston corridor is full of technology firms, consultancies and government contractors. National Landing has grown around Amazon's second headquarters. Between them sit neighborhoods of restaurants, gyms, clinics and shops that depend on people who live a few blocks away.",
        "That mix means one plan does not fit every business here. A software company selling to federal agencies needs a clear website, search visibility for specific terms and a steady LinkedIn presence. A studio in Clarendon needs to be found in Maps, keep its reviews current and show up on Instagram. We start from who your customers are and build the plan from there.",
      ],
    },
    who: [
      { title: "Startups", body: "Young companies in Ballston, Rosslyn and Crystal City that need a brand, a website and a first set of channels without hiring a full marketing team." },
      { title: "Established companies and enterprise teams", body: "Consultancies, contractors and technology firms that need a partner for campaigns, content and reporting alongside their own staff." },
      { title: "Local businesses", body: "Restaurants, clinics, studios and home service companies that win customers from nearby searches, reviews and social media." },
    ],
    neighborhoods: ["Clarendon", "Ballston", "Rosslyn", "Courthouse", "Virginia Square", "Crystal City", "Pentagon City", "Shirlington", "Columbia Pike", "Lyon Park"],
    zips: ["22201", "22202", "22203", "22204", "22205", "22206", "22207", "22209", "22213"],
    example: "A new software company in Ballston could start with a clear website and messaging, a LinkedIn plan for its founders and a small search campaign on the terms its buyers use, then add content once the first enquiries show what people ask.",
    faqs: [
      { question: "Is Paertner a local Arlington agency?", answer: "Yes. Paertner LLC is based in Arlington, Virginia. We work with businesses here, across the Washington, DC area and in the rest of the United States." },
      { question: "Can we meet in person?", answer: "Most of our work and meetings happen by video call, which keeps things quick for both sides. Ask when you book a call if an in-person meeting in Arlington matters to you." },
      { question: "Do you work with government contractors?", answer: "Yes. Contractors usually need a clear website, content that explains their capabilities and a professional presence on LinkedIn. We do not write proposals or handle procurement registrations." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
    seoSlug: "arlington-va",
  },
  {
    slug: "alexandria-va",
    place: "Alexandria, VA",
    state: "VA",
    area: { type: "City", name: "Alexandria, Virginia" },
    title: "Digital marketing agency for Alexandria, VA",
    description: "Digital marketing for Alexandria, VA businesses: SEO, social media, paid ads, content and websites for Old Town shops, Carlyle firms and West End companies.",
    intro: "We help Alexandria businesses reach residents, visitors and business buyers with one joined-up plan for search, social media, advertising, content and the website.",
    base: "Our team is based next door in Arlington. " + REMOTE,
    market: {
      heading: "Marketing a business in Alexandria",
      paragraphs: [
        "Alexandria has a split personality that marketing has to respect. Old Town and Del Ray run on independent shops, restaurants and services, with visitors arriving along King Street all year. Carlyle and Eisenhower are an office district, home to the US Patent and Trademark Office and the National Science Foundation, with law firms and associations around them.",
        "The West End and Potomac Yard are changing quickly, with new housing and the Virginia Tech Innovation Campus bringing new residents and employers. A business here should decide which of these audiences it is speaking to, because the channels and the message differ for each.",
      ],
    },
    who: [
      { title: "Startups", body: "New companies near Potomac Yard and Carlyle that need to look credible quickly: a brand, a website and a first campaign." },
      { title: "Established companies and enterprise teams", body: "Associations, professional firms and contractors that need consistent content, search visibility and reporting their leadership can read." },
      { title: "Local businesses", body: "Old Town and Del Ray shops, restaurants and services that depend on visitors and neighbors finding them on Google, Maps and Instagram." },
    ],
    neighborhoods: ["Old Town", "Del Ray", "Carlyle", "Eisenhower", "Potomac Yard", "Rosemont", "Arlandria", "West End", "Seminary Hill", "Cameron Station"],
    zips: ["22301", "22302", "22304", "22305", "22311", "22312", "22314"],
    example: "An intellectual property firm in Carlyle could start with service pages written for inventors and startups, articles that answer filing questions, and a LinkedIn plan for its attorneys.",
    faqs: [
      { question: "Is Paertner located in Alexandria?", answer: "No. We are based in Arlington, a few miles north. We work with Alexandria businesses remotely and meet by video call." },
      { question: "We rely on tourists in Old Town. Can marketing reach them before they arrive?", answer: "Yes. Visitors plan with Google Search, Maps and Instagram. A complete Google Business Profile, pages that answer what visitors ask and current photos help you get chosen before they reach King Street." },
      { question: "Do you work with associations and nonprofits?", answer: "Yes. The work is usually a clearer website, content for members and donors, email and social media, with reporting on what brings sign-ups." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
    seoSlug: "alexandria-va",
  },
  {
    slug: "fairfax-va",
    place: "Fairfax, VA",
    state: "VA",
    area: { type: "City", name: "Fairfax, Virginia" },
    title: "Digital marketing agency for Fairfax, VA",
    description: "Digital marketing for Fairfax, VA businesses: SEO, social media, paid ads, content and websites for local services, professional firms and growing companies.",
    intro: "We help businesses in the City of Fairfax and the surrounding county get found, get chosen and keep track of what brings in customers.",
    base: "Our team is based in Arlington, a short drive east on Route 50. " + REMOTE,
    market: {
      heading: "Marketing a business in Fairfax",
      paragraphs: [
        "Fairfax is a driving market. Customers come from a wide ring of suburbs, and they choose a contractor, a dentist or a law firm from search results and reviews long before they get in the car. Home services, healthcare and professional firms are the backbone of the local economy.",
        "George Mason University adds students, staff and a steady supply of new companies, and the offices around Fair Lakes and Fair Oaks house contractors and technology firms. Being visible across the right towns and ZIP codes matters more here than a single downtown address.",
      ],
    },
    who: [
      { title: "Startups", body: "Companies coming out of George Mason and the local technology scene that need a first brand, website and launch plan." },
      { title: "Established companies and enterprise teams", body: "Contractors, healthcare groups and professional firms that need campaigns, content and lead tracking across several locations." },
      { title: "Local businesses", body: "Home service companies, dental and medical practices, restaurants and shops that win work from search, Maps and reviews." },
    ],
    neighborhoods: ["Old Town Fairfax", "Fairfax Circle", "Kamp Washington", "Fair Oaks", "Fair Lakes", "Mantua", "Merrifield", "George Mason", "Greenbriar", "Fairfax Station"],
    zips: ["22030", "22031", "22032", "22033"],
    example: "A heating and cooling company in Fairfax could start with pages for each service and the towns it covers, a search campaign for urgent repairs, and call tracking that shows which jobs came from where.",
    faqs: [
      { question: "Is Paertner located in Fairfax?", answer: "No. We are based in Arlington. We work with Fairfax businesses remotely and meet by video call." },
      { question: "We serve all of Fairfax County, not only the city. Can you cover that?", answer: "Yes. For a business that travels to customers we plan the website, the Google Business Profile and the advertising around the towns and ZIP codes you really serve." },
      { question: "Do you run Google Ads for home service companies?", answer: "Yes. Paid advertising is one of our services. We set up search campaigns, landing pages and call tracking, and report the cost of each lead." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
    seoSlug: "fairfax-va",
  },
  {
    slug: "falls-church-va",
    place: "Falls Church, VA",
    state: "VA",
    area: { type: "City", name: "Falls Church, Virginia" },
    title: "Digital marketing agency for Falls Church, VA",
    description: "Digital marketing for Falls Church, VA businesses: SEO, social media, paid ads, content and websites for shops, restaurants, clinics and firms in the Little City.",
    intro: "We help Falls Church businesses stay visible to a loyal local community and to the much larger area around it.",
    base: "Our team is based in Arlington, which borders Falls Church. " + REMOTE,
    market: {
      heading: "Marketing a business in Falls Church",
      paragraphs: [
        "The City of Falls Church covers about two square miles and calls itself the Little City, and residents take shopping local seriously. Broad Street and Washington Street carry most of the independent restaurants, shops and practices, and new mixed-use projects at the west end keep adding storefronts and neighbors.",
        "The Falls Church postal area reaches well beyond the city line into Fairfax County, taking in Seven Corners, Bailey's Crossroads and the Eden Center, one of the best known Vietnamese shopping centers on the East Coast. A business here often serves two audiences at once: a tight community that knows it by name and thousands of people nearby who do not yet.",
      ],
    },
    who: [
      { title: "Startups", body: "New ventures that want a professional brand and website from the first day, at a budget that suits a small team." },
      { title: "Established companies and enterprise teams", body: "Professional firms and healthcare groups along Route 7 and Route 50 that need steady content, search visibility and clear reporting." },
      { title: "Local businesses", body: "Restaurants, shops, salons, dentists and family services that depend on neighbors, reviews and word of mouth online." },
    ],
    neighborhoods: ["Downtown Falls Church", "Broad Street", "West Falls", "Seven Corners", "Bailey's Crossroads", "Lake Barcroft", "Pimmit Hills", "Jefferson", "West Falls Church", "East Falls Church"],
    zips: ["22041", "22042", "22043", "22044", "22046"],
    example: "A family restaurant on Broad Street could start with a complete Google Business Profile, an online menu that loads fast on a phone and a simple weekly rhythm of posts and photos.",
    faqs: [
      { question: "Is Paertner located in Falls Church?", answer: "No. We are based in neighboring Arlington. We work with Falls Church businesses remotely and meet by video call." },
      { question: "My business has a Falls Church address but is in Fairfax County. Does that matter?", answer: "It matters for how you describe your location. We make sure your address, service area and nearby neighborhoods are stated the same way on your website, Google Business Profile and listings." },
      { question: "Can you market a business to more than one language community?", answer: "We write and manage content in English. If your team supplies approved text in another language, we can place it on the website and in campaigns." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
  {
    slug: "mclean-tysons-va",
    place: "McLean and Tysons, VA",
    state: "VA",
    area: { type: "AdministrativeArea", name: "McLean and Tysons, Virginia" },
    title: "Digital marketing agency for McLean and Tysons, VA",
    description: "Digital marketing for McLean and Tysons, VA: SEO, paid ads, LinkedIn, content and websites for corporate teams, professional firms, startups and local businesses.",
    intro: "We help companies in Tysons and McLean present themselves clearly to business buyers, and local firms reach one of the most demanding customer bases in the region.",
    base: "Our team is based in Arlington, a few miles down Route 123 and the Silver Line. " + REMOTE,
    market: {
      heading: "Marketing a business in McLean and Tysons",
      paragraphs: [
        "Tysons is one of the largest business districts in the Washington region, with corporate headquarters such as Capital One, four Silver Line stations and two major shopping centers. Much of the marketing done here is business to business: long sales cycles, several decision makers and buyers who research carefully before they reply to anyone.",
        "McLean next door is largely residential, with professional practices, wealth and legal advisers and high-end home services. Customers there expect polish. A dated website or an empty profile costs more trust in this market than in most.",
      ],
    },
    who: [
      { title: "Startups", body: "Funded and bootstrapped companies in Tysons that need messaging, a website and a pipeline of qualified leads." },
      { title: "Established companies and enterprise teams", body: "Corporate marketing teams that need extra hands for campaigns, landing pages, content and analytics, with reporting that fits their own." },
      { title: "Local businesses", body: "Medical and dental practices, advisers, salons and home service companies serving McLean, Tysons and Vienna." },
    ],
    neighborhoods: ["Tysons Corner", "Tysons West", "Greensboro", "Spring Hill", "Downtown McLean", "Chesterbrook", "Langley", "Chain Bridge Road", "West McLean", "Lewinsville"],
    zips: ["22101", "22102", "22182"],
    example: "A consulting firm in Tysons could start with case study pages, a LinkedIn plan for its partners and a small advertising test aimed at the job titles that buy its work.",
    faqs: [
      { question: "Is Paertner located in Tysons or McLean?", answer: "No. We are based in Arlington. We work with businesses in Tysons and McLean remotely and meet by video call." },
      { question: "Can you work alongside our in-house marketing team?", answer: "Yes. We often take on a defined part of the work, such as SEO, paid campaigns, content production or a website project, and report in the format your team already uses." },
      { question: "Do you do business-to-business marketing?", answer: "Yes. For companies that sell to other companies we focus on clear positioning, a website that explains the offer, search visibility, LinkedIn and tracking leads back to their source." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
  {
    slug: "reston-va",
    place: "Reston, VA",
    state: "VA",
    area: { type: "AdministrativeArea", name: "Reston, Virginia" },
    title: "Digital marketing agency for Reston, VA",
    description: "Digital marketing for Reston, VA businesses: SEO, paid ads, LinkedIn, content and websites for technology companies, contractors, startups and local services.",
    intro: "We help Reston companies explain complex products simply and reach the buyers who need them, and local businesses reach the people who live and work nearby.",
    base: "Our team is based in Arlington, at the other end of the Dulles corridor. " + REMOTE,
    market: {
      heading: "Marketing a business in Reston",
      paragraphs: [
        "Reston began in 1964 as a planned community and grew into one of the main technology and government contracting centers of the Dulles corridor. The Silver Line stations and Reston Town Center have added offices, apartments and restaurants, so the daytime population is large and well paid.",
        "Many companies here sell technical services to businesses and agencies. Their marketing problem is rarely attention; it is clarity. Buyers need to understand what the company does, see proof and find it when they search for the specific problem. Local services around the village centers face a different task: staying the first choice of residents who have many options.",
      ],
    },
    who: [
      { title: "Startups", body: "Software and services startups that need positioning, a website and a first repeatable source of leads." },
      { title: "Established companies and enterprise teams", body: "Technology firms and contractors that need content, search visibility and campaign support alongside their own marketing staff." },
      { title: "Local businesses", body: "Restaurants, fitness studios, clinics and services around Reston Town Center, Lake Anne and the village centers." },
    ],
    neighborhoods: ["Reston Town Center", "Lake Anne", "Wiehle-Reston East", "Reston Station", "South Lakes", "North Point", "Hunters Woods", "Tall Oaks", "Sunrise Valley", "Plaza America"],
    zips: ["20190", "20191", "20194"],
    example: "A cybersecurity services company in Reston could start with plain-language service pages, two or three articles that answer the questions buyers bring to sales calls, and LinkedIn advertising aimed at security and IT leaders.",
    faqs: [
      { question: "Is Paertner located in Reston?", answer: "No. We are based in Arlington. We work with Reston businesses remotely and meet by video call." },
      { question: "Our product is technical. Can you write about it accurately?", answer: "We start with interviews with your experts and write in plain language from what they tell us. Your team reviews every piece before it is published." },
      { question: "Do you build web applications as well as websites?", answer: "Yes. Websites and web apps are one of our services, from a marketing site to a custom application with sign-in and a database." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
  {
    slug: "washington-dc",
    place: "Washington, DC",
    state: "DC",
    area: { type: "City", name: "Washington, DC" },
    title: "Digital marketing agency for Washington, DC",
    description: "Digital marketing for Washington, DC: SEO, social media, paid ads, content and websites for startups, associations, professional firms and neighborhood businesses.",
    intro: "We help DC organizations stand out in a city where almost every field is crowded, with one plan across search, social media, advertising, content and the website.",
    base: "Our team is based in Arlington, across the Potomac from DC. " + REMOTE,
    market: {
      heading: "Marketing a business in Washington, DC",
      paragraphs: [
        "DC is a city of neighborhoods and a national capital at once. A cafe on H Street, a law firm on K Street and an association near Dupont Circle share a ZIP code range and almost nothing else. The local market is dense and competitive, with customers who compare options carefully and change jobs and addresses often.",
        "Many DC organizations also speak to a national audience: associations, nonprofits, advocacy groups and firms whose clients are everywhere. For them the work is content, search visibility on national terms and a website that serves members, donors or clients well. We set the balance between local and national from where your customers actually are.",
      ],
    },
    who: [
      { title: "Startups", body: "DC startups in technology, policy and consumer services that need a brand, a website and an audience quickly." },
      { title: "Established companies and enterprise teams", body: "Associations, nonprofits, law and consulting firms that need consistent content, campaigns and reporting for leadership and boards." },
      { title: "Local businesses", body: "Restaurants, clinics, studios and shops that compete block by block for nearby customers." },
    ],
    neighborhoods: ["Dupont Circle", "Georgetown", "Capitol Hill", "Downtown", "Shaw", "Logan Circle", "Adams Morgan", "Navy Yard", "Columbia Heights", "Petworth", "Tenleytown", "H Street"],
    zips: ["20001", "20002", "20003", "20005", "20007", "20009", "20010", "20011", "20016", "20036", "20037"],
    example: "A membership association near Dupont Circle could start with a clearer join page, articles on the questions its field searches for, and an email and LinkedIn rhythm that brings members back to the site.",
    faqs: [
      { question: "Is Paertner located in Washington, DC?", answer: "No. We are based in Arlington, Virginia, across the river from DC. We work with DC organizations remotely and meet by video call." },
      { question: "Do you work with nonprofits and associations?", answer: "Yes. Typical work includes the website, content for members and donors, search visibility, social media and reports that show what leads to sign-ups or donations." },
      { question: "Our audience is national. Is a DC area agency a good fit?", answer: "Location matters little for national work. What matters is clear content, sound technical SEO and honest reporting, which we provide for clients across the United States." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
    seoSlug: "washington-dc",
  },
  {
    slug: "bethesda-md",
    place: "Bethesda, MD",
    state: "MD",
    area: { type: "AdministrativeArea", name: "Bethesda, Maryland" },
    title: "Digital marketing agency for Bethesda, MD",
    description: "Digital marketing for Bethesda, MD businesses: SEO, social media, paid ads, content and websites for medical practices, professional firms, startups and shops.",
    intro: "We help Bethesda practices, firms and shops earn the trust of well-informed customers who research before they call.",
    base: "Our team is based in Arlington, Virginia, a short trip across the river. " + REMOTE,
    market: {
      heading: "Marketing a business in Bethesda",
      paragraphs: [
        "Bethesda is shaped by health and science. The National Institutes of Health and Walter Reed are here, and around them are medical and dental practices, life science companies and the professionals who work in them. Downtown, Bethesda Row and the Woodmont Triangle hold restaurants, boutiques and studios, and Marriott has its headquarters a few blocks away.",
        "Customers in Bethesda tend to read the details. They compare credentials, reviews and websites, and they notice vague claims. Marketing that works here is specific: what you do, who does it, what it costs and what past customers say.",
      ],
    },
    who: [
      { title: "Startups", body: "Health, life science and services startups that need to explain a new offer clearly to customers and investors." },
      { title: "Established companies and enterprise teams", body: "Professional firms and healthcare groups that need accurate content, search visibility and campaign support." },
      { title: "Local businesses", body: "Medical, dental and wellness practices, restaurants, boutiques and home services in Bethesda and Chevy Chase." },
    ],
    neighborhoods: ["Downtown Bethesda", "Bethesda Row", "Woodmont Triangle", "Battery Lane", "Edgemoor", "Glen Echo", "Westbard", "Wyngate", "Carderock", "Bradley Hills"],
    zips: ["20814", "20816", "20817"],
    example: "A dental practice near Bethesda Row could start with a page for each treatment, clinician profiles with real photos, online booking and a simple routine for asking patients for reviews.",
    faqs: [
      { question: "Is Paertner located in Bethesda?", answer: "No. We are based in Arlington, Virginia. We work with Bethesda businesses remotely and meet by video call." },
      { question: "Do you work with medical and dental practices?", answer: "Yes. We build the website, service pages, local search presence and advertising. Your clinicians approve all health information, and we do not handle patient records." },
      { question: "You are in Virginia. Does working across the state line change anything?", answer: "No. The Washington area is one market for search and advertising, and our work is done online. Your pages, profile and campaigns are built around Bethesda and Montgomery County." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
  {
    slug: "silver-spring-md",
    place: "Silver Spring, MD",
    state: "MD",
    area: { type: "AdministrativeArea", name: "Silver Spring, Maryland" },
    title: "Digital marketing agency for Silver Spring, MD",
    description: "Digital marketing for Silver Spring, MD businesses: SEO, social media, paid ads, content and websites for restaurants, services, nonprofits and growing companies.",
    intro: "We help Silver Spring businesses reach one of the most varied communities in the region, downtown and across the neighborhoods around it.",
    base: "Our team is based in Arlington, Virginia. " + REMOTE,
    market: {
      heading: "Marketing a business in Silver Spring",
      paragraphs: [
        "Silver Spring is large and varied. Downtown has offices, theaters and a restaurant scene known for its range, including many Ethiopian restaurants, while the wider postal area stretches north through Wheaton, White Oak and Aspen Hill. Federal agencies such as NOAA and the FDA have their headquarters here, alongside many nonprofits and media companies.",
        "Because the area is so spread out, a Silver Spring address means different things to different customers. A business should be precise about which part it serves, and many do well by speaking directly to a particular community. Social media and Maps carry a lot of weight for restaurants and services here.",
      ],
    },
    who: [
      { title: "Startups", body: "New companies and nonprofits that need a brand, a website and a first audience on a careful budget." },
      { title: "Established companies and enterprise teams", body: "Nonprofits, healthcare providers and contractors that need steady content, campaigns and reporting." },
      { title: "Local businesses", body: "Restaurants, salons, clinics, contractors and shops from downtown to Wheaton and White Oak." },
    ],
    neighborhoods: ["Downtown Silver Spring", "Fenton Village", "Woodside", "Four Corners", "Wheaton", "White Oak", "Colesville", "Glenmont", "Aspen Hill", "Forest Glen"],
    zips: ["20901", "20902", "20903", "20904", "20905", "20906", "20910"],
    example: "A restaurant in Fenton Village could start with a complete Google Business Profile, a menu page that reads well on a phone, and a weekly plan for photos and short videos on Instagram.",
    faqs: [
      { question: "Is Paertner located in Silver Spring?", answer: "No. We are based in Arlington, Virginia. We work with Silver Spring businesses remotely and meet by video call." },
      { question: "Our customers are spread across several neighborhoods. How do you handle that?", answer: "We name the areas you really serve on the website and in your Google Business Profile, and we aim advertising by ZIP code so the budget goes where your customers are." },
      { question: "Can a small restaurant or shop afford this?", answer: "Often yes. Many small businesses start with one service, such as a Google Business Profile and local search setup or a social media plan, and add more when it pays for itself." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
  {
    slug: "rockville-md",
    place: "Rockville, MD",
    state: "MD",
    area: { type: "City", name: "Rockville, Maryland" },
    title: "Digital marketing agency for Rockville, MD",
    description: "Digital marketing for Rockville, MD businesses: SEO, paid ads, social media, content and websites for biotech and technology firms, professional services and shops.",
    intro: "We help Rockville companies along the I-270 corridor reach specialist buyers, and local businesses stand out on a very busy Rockville Pike.",
    base: "Our team is based in Arlington, Virginia. " + REMOTE,
    market: {
      heading: "Marketing a business in Rockville",
      paragraphs: [
        "Rockville is the seat of Montgomery County and a center of the I-270 corridor, known for biotechnology and technology companies. These firms sell to scientists, hospitals, agencies and other companies, so their marketing depends on accurate content, search visibility for specialist terms and a website that makes a complex offer easy to follow.",
        "Rockville Pike is the opposite kind of market: mile after mile of retail, restaurants, car dealers and services competing for the same drivers. Around Town Square, King Farm and Twinbrook, local businesses win by being easy to find and well reviewed, since customers have plenty of other places to go.",
      ],
    },
    who: [
      { title: "Startups", body: "Biotech, health technology and software startups that need clear messaging, a credible website and investor-ready materials online." },
      { title: "Established companies and enterprise teams", body: "Life science and technology firms, law practices and county-wide service companies that need content, campaigns and analytics support." },
      { title: "Local businesses", body: "Restaurants, retailers, clinics and home service companies around Rockville Pike, Town Square and the neighborhoods." },
    ],
    neighborhoods: ["Rockville Town Square", "Rockville Pike", "Twinbrook", "King Farm", "Fallsgrove", "West End", "East Rockville", "Research Boulevard", "Shady Grove", "North Bethesda"],
    zips: ["20850", "20851", "20852", "20853"],
    example: "A laboratory services company off Research Boulevard could start with a page for each service written for the scientists who buy it, a short enquiry form and search advertising on the specific tests it runs.",
    faqs: [
      { question: "Is Paertner located in Rockville?", answer: "No. We are based in Arlington, Virginia. We work with Rockville businesses remotely and meet by video call." },
      { question: "Can you market a scientific or technical company?", answer: "Yes. We interview your experts, write in plain and accurate language, and have your team approve every piece. We do not make clinical or regulatory claims on your behalf." },
      { question: "We are on Rockville Pike with many competitors nearby. What helps most?", answer: "Being the easiest to choose: a complete Google Business Profile, recent reviews with replies, clear prices or offers on the website and advertising aimed at the ZIP codes around you." },
      { question: "How much does digital marketing cost?", answer: COST },
    ],
  },
];

export const areaPage = (slug: string) => AREA_PAGES.find((p) => p.slug === slug);
export const areaPath = (p: { slug: string }) => "/services/digital-marketing/" + p.slug;
