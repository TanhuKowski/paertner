import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import QuoteRequest from "@/components/QuoteRequest";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList, PageHeader } from "@/components/ui";
import { seoFor } from "@/lib/service-seo";

const TITLE = "Digital marketing and web development for startups";
const DESCRIPTION = "Marketing and web development for startups from Paertner: brand, website or web app, launch, SEO, social media and paid ads. Start with one piece, add more as you grow.";
const INTRO = "A startup rarely needs a full marketing department. It needs the right few things done well, in the right order: a clear message, a website that earns trust, and one or two channels that bring in the first customers.";

const STAGES = [
  { title: "Before launch", body: "Positioning and a simple brand: name the customer, the problem and why you. Then a website or landing page that says it plainly, with a way to join a list or book a call." },
  { title: "Launch", body: "One or two channels chosen for where your buyers already are, with tracking in place from the first day so you learn from every visit and enquiry." },
  { title: "First customers", body: "Use what the first sales taught you. Sharpen the pages people land on, answer the questions buyers keep asking, and put more behind the channel that works." },
  { title: "Growth", body: "Add search content, paid campaigns and regular reporting. Hand over what your team wants to run and keep us for the parts that need specialists." },
];

const NEEDS = [
  "A clear message and brand basics",
  "A fast website or landing page",
  "A web app or product build, when the product is software",
  "Search visibility for the terms buyers use",
  "LinkedIn, Instagram or other social channels, chosen for your audience",
  "Small paid tests before larger budgets",
  "Analytics and lead tracking from the first day",
  "Content that explains the product simply",
];

const FAQS = [
  { question: "We have a small budget. Where should a startup begin?", answer: "With the message and one page that explains it well. After that, choose a single channel where your buyers already spend time. Spreading a small budget across many channels is the most common mistake we see." },
  { question: "Can you build our product as well as our website?", answer: "Yes. Websites and web apps are one of our services, from a marketing site to a custom application with sign-in and a database. Scope, timeline and price are agreed before work starts." },
  { question: "Do you take equity instead of payment?", answer: "No. We work for agreed fees. You can start with a single package and add more as revenue allows." },
  { question: "How fast can a startup website go live?", answer: "It depends on the size of the site and how ready the content is. We give a timeline with the quote, after a free 30 minute call about what you need." },
  { question: "Will we own the website, the code and the accounts?", answer: "Yes. The site, its content, the domain, analytics and advertising accounts are set up in your name or handed over to you." },
  { question: "How much does it cost?", answer: "Choose a package on the quote page to see an estimate, then book a free 30 minute call. The plan and the price are agreed before any work starts." },
];

export const generateMetadata = () => meta(TITLE, DESCRIPTION, "/startups");

export default async function Startups() {
  const [services, site] = await Promise.all([getServices(), getSite()]);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Startups" }]} label="Startups" title={TITLE} intro={INTRO}>
        <Button href="/quote">
          Get a quote <ArrowIcon />
        </Button>
        <Button href="#quote-form" tone="outline">
          Ask a question
        </Button>
      </PageHeader>
      <section className="section wrap service-detail">
        <div className="card service-included" data-reveal>
          <h2>What startups usually need</h2>
          <ul className="check-list">
            {NEEDS.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <Button href="/quote" size="md">
            See packages and prices <ArrowIcon />
          </Button>
        </div>
        <div className="service-explanation" data-reveal>
          <article>
            <h2>One team instead of five freelancers</h2>
            <p>Early companies often piece marketing together from a designer, a developer, an ads freelancer and a friend who writes. The parts rarely fit, and the founder ends up managing all of them.</p>
            <p>Paertner is one team for the brand, the website or web app, search, social media, advertising and the numbers. You get one plan, one point of contact and one report.</p>
          </article>
          <article>
            <h2>Start small, on purpose</h2>
            <p>You do not have to buy everything at once. Most startups begin with one package, see what it brings, and add the next piece when the first one has proved itself.</p>
          </article>
        </div>
      </section>
      <QuoteRequest services={services.map((x) => x.title)} title="Request a free quote for your startup" body="Tell us where the company is today and what you want to reach. We reply with a suggested first step." />
      <section className="section wrap" aria-labelledby="startup-stages-title">
        <div className="section-head" data-reveal>
          <h2 id="startup-stages-title">What to do at each stage</h2>
        </div>
        <ol className="steps" data-reveal="stagger">
          {STAGES.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="info-strip" data-reveal>
          <strong>What this can look like</strong>
          <p>A two-person software startup could begin with a one-page site and a clear message, a LinkedIn plan for the founders and a small search campaign on the exact problem it solves, then add articles once the first calls show what buyers ask.</p>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="startup-services-title">
        <div className="section-head" data-reveal>
          <h2 id="startup-services-title">Services for startups</h2>
        </div>
        <div className="row-list" data-reveal="stagger">
          {services.map((s) => (
            <a className="row-link" href={"/services/" + s.slug} key={s.id}>
              <i className="service-icon" aria-hidden>
                <ServiceIcon service={s.slug} size={20} />
              </i>
              <h3>{seoFor(s).heading}</h3>
              <span>{s.short}</span>
              <span className="row-arrow" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
        <Button href="/areas" size="md" tone="outline">
          Areas we serve <ArrowIcon />
        </Button>
      </section>
      <FaqList faqs={FAQS} title="Questions from startups" />
      <CtaSection site={site} title="Get a quote for *your startup*" />
      <JsonLd
        nodes={[
          webPageLd("/startups", TITLE, DESCRIPTION),
          breadcrumbLd([{ label: "Startups", href: "/startups" }]),
          {
            "@type": "Service",
            "@id": abs("/startups") + "#service",
            name: TITLE,
            serviceType: "Digital marketing and web development",
            description: DESCRIPTION,
            url: abs("/startups"),
            provider: { "@id": abs("/") + "#organization" },
            audience: { "@type": "BusinessAudience", name: "Startups" },
            areaServed: { "@type": "Country", name: "United States" },
          },
          faqLd(FAQS),
        ]}
      />
    </main>
  );
}
