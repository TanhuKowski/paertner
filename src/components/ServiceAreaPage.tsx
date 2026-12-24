import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { FloatCard, Marquee, PlanPanel, QuoteButton, Rail, Route, SceneHero, SplitStory } from "@/components/scene";
import { SERVICE_GROUP } from "@/lib/quote";
import { seoFor } from "@/lib/service-seo";
import { serviceGuides } from "@/lib/service-guides";
import { localPicture, pairPicture, servicePicture } from "@/lib/stock";
import { AREA_PAGES, areaPage, type AreaPage } from "@/lib/area-pages";
import { SERVICE_WORDS, angleFor, isGenericPair, serviceAreaPath } from "@/lib/service-areas";
import { zipPath, hasZipPage } from "@/lib/zip-pages";

const STATE_NAME = { VA: "Northern Virginia", DC: "Washington, DC", MD: "Maryland" } as const;

const words = (slug: string, title: string) => SERVICE_WORDS[slug] ?? { name: title.toLowerCase(), heading: title, title };
const headingFor = (slug: string, title: string, area: AreaPage) => words(slug, title).heading + " in " + area.place;
const descriptionFor = (slug: string, title: string, area: AreaPage) =>
  `${words(slug, title).title} for ${area.place} businesses, including ${area.neighborhoods.slice(0, 3).join(", ")}. From a team based in Arlington, Virginia. Free 30 minute call.`;

async function find(service: string, areaSlug: string) {
  const area = areaPage(areaSlug);
  if (!area || !isGenericPair(service, areaSlug) || !angleFor(service, area)) return null;
  const services = await getServices();
  const s = services.find((x) => x.slug === service);
  return s ? { area, s, services } : null;
}

export async function serviceAreaMeta(service: string, areaSlug: string) {
  const found = await find(service, areaSlug);
  if (!found) notFound();
  const { area, s } = found;
  return meta(headingFor(s.slug, s.title, area), descriptionFor(s.slug, s.title, area), serviceAreaPath(s.slug, area.slug), pairPicture(s.slug, area.slug).src);
}

/** One service in one area: the service's own copy, the area's copy and a paragraph written for the pair. */
export default async function ServiceAreaPage({ service, area: areaSlug }: { service: string; area: string }) {
  const found = await find(service, areaSlug);
  if (!found) notFound();
  const { area, s, services } = found;
  const site = await getSite();
  const w = words(s.slug, s.title);
  const seo = seoFor(s);
  const guide = serviceGuides[s.slug];
  const path = serviceAreaPath(s.slug, area.slug);
  const heading = headingFor(s.slug, s.title, area);
  const description = descriptionFor(s.slug, s.title, area);
  const quote = SERVICE_GROUP[s.slug] ? "/quote?group=" + SERVICE_GROUP[s.slug] : "/quote";
  const crumbs = [{ label: "Services", href: "/services" }, { label: s.title, href: "/services/" + s.slug }, { label: area.place }];
  const faqs = [area.faqs[0], ...seo.faqs];
  return (
    <main id="main">
      <SceneHero
        picture={pairPicture(s.slug, area.slug)}
        crumbs={crumbs}
        eyebrow={s.title + " in " + STATE_NAME[area.state]}
        title={heading}
        intro={angleFor(s.slug, area)}
        facts={["Based in Arlington, Virginia", "Free 30 minute call", "Price agreed before work starts"]}
        aside={
          <>
            <FloatCard title="What is included">
              <ul className="check-list">
                {s.deliverables.slice(0, 5).map((d, i) => (
                  <li key={i}>{d.label}</li>
                ))}
              </ul>
            </FloatCard>
            <FloatCard title={"ZIP codes we cover in " + area.place} tilt="b">
              <ul className="zip-chips">
                {area.zips.map((z) => (
                  <li key={z}>{hasZipPage(z) ? <a href={zipPath(z)}>{z}</a> : z}</li>
                ))}
              </ul>
            </FloatCard>
          </>
        }
      >
        <QuoteButton service={s.title} />
        <Button href={quote} tone="outline">
          See packages and prices
        </Button>
      </SceneHero>
      <Marquee items={area.neighborhoods} />
      <Marquee items={s.deliverables.map((d) => d.label)} reverse />
      <SplitStory
        picture={servicePicture(s)}
        badge={
          <>
            <b>{area.zips.length}</b> ZIP codes and {area.neighborhoods.length} neighborhoods covered
          </>
        }
      >
        <h2>
          {w.heading} for {area.place} businesses
        </h2>
        <p>{s.approach}</p>
        <p>{area.market.paragraphs[0]}</p>
        <h3>What you get</h3>
        <p>{s.outcome}</p>
        <h3>Where we work in {area.place}</h3>
        <ul className="place-chips">
          {area.neighborhoods.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <h3>Where we are</h3>
        <p>{area.base}</p>
      </SplitStory>
      <section className="section wrap" aria-labelledby="pair-who-title">
        <div className="section-head" data-reveal>
          <h2 id="pair-who-title">Who we work with in {area.place}</h2>
        </div>
        <Route items={area.who} icons="audience" />
        {guide && <PlanPanel>{guide.example}</PlanPanel>}
      </section>
      {guide && (
        <section className="section wrap" aria-labelledby="pair-process-title">
          <div className="section-head section-head--row" data-reveal>
            <h2 id="pair-process-title">How the work runs</h2>
            <QuoteButton service={s.title} size="md" />
          </div>
          <Route items={guide.steps} />
        </section>
      )}
      <section className="section wrap" aria-labelledby="pair-services-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="pair-services-title">Every service in {area.place}</h2>
          <Button href={"/services/" + s.slug} size="md" tone="outline">
            Service details <ArrowIcon />
          </Button>
        </div>
        <Rail
          label={"Every service in " + area.place}
          items={services
            .filter((t) => t.slug !== s.slug)
            .map((t) => ({ href: serviceAreaPath(t.slug, area.slug), title: words(t.slug, t.title).heading + " in " + area.place, text: t.short, picture: servicePicture(t), icon: t.slug }))}
        />
      </section>
      <FaqList faqs={faqs} title={`Questions about ${w.name} in ${area.place}`} />
      <section className="section wrap" aria-labelledby="pair-areas-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="pair-areas-title">{w.heading} in other areas</h2>
          <Button href="/areas" size="md" tone="outline">
            All areas we serve <ArrowIcon />
          </Button>
        </div>
        <Rail
          label={w.heading + " in other areas"}
          items={AREA_PAGES.filter((p) => p.slug !== area.slug).map((p) => ({ href: serviceAreaPath(s.slug, p.slug), title: w.heading + " in " + p.place, text: p.neighborhoods.slice(0, 3).join(", ") + " and more", picture: pairPicture(s.slug, p.slug) }))}
        />
      </section>
      <CtaSection site={site} title={`Get a quote for ${w.name} in *${area.place}*`} />
      <JsonLd
        nodes={[
          webPageLd(path, heading, description),
          breadcrumbLd([...crumbs.slice(0, 2), { label: area.place, href: path }]),
          {
            "@type": "Service",
            "@id": abs(path) + "#service",
            name: heading,
            serviceType: w.heading,
            description,
            url: abs(path),
            provider: { "@id": abs("/") + "#organization" },
            areaServed: { "@type": area.area.type, name: area.area.name },
          },
          faqLd(faqs),
        ]}
      />
    </main>
  );
}
