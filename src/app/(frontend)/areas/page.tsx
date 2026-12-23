import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import QuoteRequest from "@/components/QuoteRequest";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList, PageHeader } from "@/components/ui";
import { AREA_PAGES, STATES, areaPath } from "@/lib/area-pages";
import { LOCAL_PAGES, localPath } from "@/lib/local-pages";

const TITLE = "Areas we serve: Washington, DC, Virginia and Maryland";
const HEADING = "Digital marketing for Washington, DC, Northern Virginia and Maryland";
const DESCRIPTION = "Paertner is a digital marketing agency in Arlington, VA serving Washington, DC, Northern Virginia and Maryland. Find your area, its ZIP codes and how we work there.";
const FAQS = [
  { question: "Where is Paertner based?", answer: "Paertner LLC is based in Arlington, Virginia. We work with businesses across the Washington, DC area and the rest of the United States." },
  { question: "My town is not on this list. Can you still help?", answer: "Yes. These pages cover the places we write about in detail. We work with businesses anywhere in the United States, remotely and by video call." },
  { question: "Do you work with startups and larger companies, or only local businesses?", answer: "All three. Startups usually need a brand, a website and first channels. Larger companies use us for a defined part of the work alongside their own team. Local businesses usually start with search, reviews and social media." },
  { question: "How do we start?", answer: "Choose a package on the quote page to see an estimate, then book a free 30 minute call. The plan and the price are agreed before any work starts." },
];

export const generateMetadata = () => meta(TITLE, DESCRIPTION, "/areas");

export default async function Areas() {
  const [site, services] = await Promise.all([getSite(), getServices()]);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Areas" }]} label="Areas" title={HEADING} intro="We are based in Arlington, Virginia and work with startups, established companies and local businesses across the Washington area. Each page below covers one place: its neighborhoods and ZIP codes, how its market works and what we would do first.">
        <Button href="/quote">
          Get a quote <ArrowIcon />
        </Button>
        <Button href="/services" tone="outline">
          See all services
        </Button>
        <Button href="/startups" tone="ghost">
          For startups
        </Button>
      </PageHeader>
      {STATES.map((state) => (
        <section className="section wrap" aria-labelledby={"areas-" + state.key} key={state.key}>
          <div className="section-head" data-reveal>
            <h2 id={"areas-" + state.key}>{state.name}</h2>
          </div>
          <div className="row-list" data-reveal="stagger">
            {AREA_PAGES.filter((p) => p.state === state.key).map((p) => (
              <a className="row-link" href={areaPath(p)} key={p.slug}>
                <i className="service-icon" aria-hidden>
                  <ServiceIcon service="digital-marketing" size={20} />
                </i>
                <h3>Digital marketing in {p.place}</h3>
                <span>ZIP codes {p.zips.join(", ")}</span>
                <span className="row-arrow" aria-hidden>
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>
      ))}
      <section className="section wrap" aria-labelledby="areas-seo">
        <div className="section-head" data-reveal>
          <h2 id="areas-seo">Local SEO by area</h2>
        </div>
        <div className="row-list" data-reveal="stagger">
          {LOCAL_PAGES.map((p) => (
            <a className="row-link" href={localPath(p)} key={p.slug}>
              <i className="service-icon" aria-hidden>
                <ServiceIcon service="seo" size={20} />
              </i>
              <h3>SEO services in {p.place}</h3>
              <span>{p.neighborhoods.slice(0, 3).join(", ")} and more</span>
              <span className="row-arrow" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </section>
      <QuoteRequest services={services.map((x) => x.title)} />
      <FaqList faqs={FAQS} title="Questions about where we work" />
      <CtaSection site={site} />
      <JsonLd
        nodes={[
          webPageLd("/areas", HEADING, DESCRIPTION, "CollectionPage"),
          breadcrumbLd([{ label: "Areas", href: "/areas" }]),
          { "@type": "ItemList", itemListElement: AREA_PAGES.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: "Digital marketing in " + p.place, url: abs(areaPath(p)) })) },
          faqLd(FAQS),
        ]}
      />
    </main>
  );
}
