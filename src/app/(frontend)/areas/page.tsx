import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import { FloatCard, Marquee, QuoteButton, SceneHero, SplitStory } from "@/components/scene";
import { stock } from "@/lib/stock";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { AREA_PAGES, STATES, areaPath } from "@/lib/area-pages";
import { serviceAreaPath } from "@/lib/service-areas";
import { hasZipPage, zipPath } from "@/lib/zip-pages";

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
      <SceneHero
        picture={stock.areas.DC}
        crumbs={[{ label: "Areas" }]}
        eyebrow="Areas we serve"
        title={HEADING}
        intro="We are based in Arlington, Virginia and work with startups, established companies and local businesses across the Washington area. Each page covers one place: its neighborhoods and ZIP codes, how its market works and what we would do first."
        aside={
          <>
            <FloatCard title="Where we work">
              <div className="float-stat">
                <div>
                  <b>{AREA_PAGES.length}</b>
                  <span>area pages</span>
                </div>
                <div>
                  <b>{new Set(AREA_PAGES.flatMap((p) => p.zips)).size}</b>
                  <span>ZIP codes</span>
                </div>
                <div>
                  <b>{STATES.length}</b>
                  <span>regions</span>
                </div>
              </div>
            </FloatCard>
            <FloatCard title="Jump to a region" tilt="b">
              <ul className="zip-chips">
                {STATES.map((state) => (
                  <li key={state.key}>
                    <a href={"#areas-" + state.key}>{state.name}</a>
                  </li>
                ))}
              </ul>
            </FloatCard>
          </>
        }
      >
        <QuoteButton />
        <Button href="/services" tone="outline">
          See all services
        </Button>
        <Button href="/startups" tone="ghost">
          For startups
        </Button>
      </SceneHero>
      <Marquee items={AREA_PAGES.map((p) => p.place)} />
      <Marquee items={AREA_PAGES.flatMap((p) => p.neighborhoods.slice(0, 2))} reverse />
      {STATES.map((state, i) => {
        const pages = AREA_PAGES.filter((p) => p.state === state.key);
        return (
          <SplitStory
            key={state.key}
            flip={i % 2 === 1}
            picture={stock.areas[state.key]}
            badge={
              <>
                <b>{pages.reduce((n, p) => n + p.zips.length, 0)}</b> ZIP codes in {pages.length} {pages.length === 1 ? "area" : "areas"}
              </>
            }
          >
            <h2 id={"areas-" + state.key} className="anchor-title">
              {state.name}
            </h2>
            <div className="row-list" data-reveal="stagger">
              {pages.map((p) => (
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
          </SplitStory>
        );
      })}
      <section className="section wrap" aria-labelledby="areas-services">
        <div className="section-head" data-reveal>
          <h2 id="areas-services">Every service in every area</h2>
        </div>
        <div className="area-matrix" data-reveal="stagger">
          {AREA_PAGES.map((p) => (
            <article className="area-matrix-card" key={p.slug}>
              <h3>
                <a href={areaPath(p)}>{p.place}</a>
              </h3>
              <ul className="zip-chips" aria-label={"Services in " + p.place}>
                {services.map((s) => (
                  <li key={s.slug}>
                    <a href={serviceAreaPath(s.slug, p.slug)}>{s.title}</a>
                  </li>
                ))}
              </ul>
              <ul className="zip-chips zip-chips--quiet" aria-label={"ZIP codes in " + p.place}>
                {p.zips.map((z) => (
                  <li key={z}>{hasZipPage(z) ? <a href={zipPath(z)}>{z}</a> : z}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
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
