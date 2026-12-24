import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import { notFound } from "next/navigation";
import { FloatCard, Marquee, QuoteButton, Rail, SceneHero, SplitStory } from "@/components/scene";
import { servicePicture, zipPicture } from "@/lib/stock";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { areaPath } from "@/lib/area-pages";
import { SERVICE_WORDS, serviceAreaPath } from "@/lib/service-areas";
import { ZIP_PAGES, hasZipPage, listOf, zipPage, zipPath, type ZipPage } from "@/lib/zip-pages";

type Props = { params: Promise<{ zip: string }> };

const headingFor = (p: ZipPage) => `Digital marketing services in ${p.area.place} ${p.zip}`;
const descriptionFor = (p: ZipPage) => `Marketing, websites, SEO, social media and advertising for businesses in ZIP code ${p.zip}: ${listOf(p.places)} in ${p.area.place}. Free 30 minute call.`;

export async function generateMetadata({ params }: Props) {
  const page = zipPage((await params).zip);
  if (!page) notFound();
  return meta(`Digital marketing in ${page.area.place} ${page.zip}`, descriptionFor(page), zipPath(page.zip));
}

export default async function ZipArea({ params }: Props) {
  const page = zipPage((await params).zip);
  if (!page) notFound();
  const { area, zip, places } = page;
  const [services, site] = await Promise.all([getServices(), getSite()]);
  const path = zipPath(zip);
  const heading = headingFor(page);
  const description = descriptionFor(page);
  const nearby = area.zips.filter((z) => z !== zip);
  const nearbyPages = nearby.filter(hasZipPage);
  const crumbs = [{ label: "Areas", href: "/areas" }, { label: area.place, href: areaPath(area) }, { label: zip }];
  const names = services.map((s) => SERVICE_WORDS[s.slug]?.name ?? s.title.toLowerCase());
  const faqs = [
    { question: `Do you work with businesses in ZIP code ${zip}?`, answer: `Yes. ${zip} is one of the ${area.place} ZIP codes we cover. It takes in ${listOf(places)}. ${area.base}` },
    { question: `Which services are available in ${zip}?`, answer: `All of them: ${listOf(names)}. You can start with one service and add others later.` },
    { question: "Do we have to be in this ZIP code to work with you?", answer: `No. We also cover ${nearby.length ? "the other " + area.place + " ZIP codes (" + nearby.join(", ") + ")" : "the rest of the area"}, the wider Washington, DC region and businesses across the United States.` },
    area.faqs[area.faqs.length - 1],
  ];
  return (
    <main id="main">
      <SceneHero
        picture={zipPicture(zip, area.slug)}
        crumbs={crumbs}
        eyebrow={`ZIP code ${zip}`}
        title={heading}
        intro={`ZIP code ${zip} takes in ${listOf(places)} in ${area.place}. Every Paertner service is available to businesses here, from one team based in Arlington, Virginia.`}
        facts={["All services available", "Free 30 minute call", "Price agreed before work starts"]}
        aside={
          <>
            <FloatCard title={"In ZIP code " + zip}>
              <ul className="check-list">
                {places.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </FloatCard>
            {nearby.length > 0 && (
              <FloatCard title={"Other " + area.place + " ZIP codes"} tilt="b">
                <ul className="zip-chips">
                  {nearby.map((z) => (
                    <li key={z}>{hasZipPage(z) ? <a href={zipPath(z)}>{z}</a> : z}</li>
                  ))}
                </ul>
              </FloatCard>
            )}
          </>
        }
      >
        <QuoteButton />
        <Button href={areaPath(area)} tone="outline">
          About this area
        </Button>
      </SceneHero>
      <Marquee items={[...places, ...area.neighborhoods.filter((n) => !places.includes(n))]} />
      <Marquee items={services.map((s) => s.title + " in " + zip)} reverse />
      <section className="section wrap" aria-labelledby="zip-services-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="zip-services-title">Services available in {zip}</h2>
          <QuoteButton size="md" />
        </div>
        <div className="row-list" data-reveal="stagger">
          {services.map((s) => (
            <a className="row-link" href={serviceAreaPath(s.slug, area.slug)} key={s.slug}>
              <i className="service-icon" aria-hidden>
                <ServiceIcon service={s.slug} size={20} />
              </i>
              <h3>
                {SERVICE_WORDS[s.slug]?.heading ?? s.title} in {area.place}
              </h3>
              <span>{s.short}</span>
              <span className="row-arrow" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
      </section>
      <SplitStory
        picture={servicePicture(services[ZIP_PAGES.indexOf(page) % services.length])}
        badge={
          <>
            <b>{services.length}</b> services in ZIP code {zip}
          </>
        }
      >
        <h2>
          Marketing a business in {zip}
        </h2>
        <p>
          {zip} is the part of {area.place} around {listOf(places)}. {area.market.paragraphs[0]}
        </p>
        <h3>What is in this ZIP code</h3>
        <ul className="place-chips">
          {places.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <h3>Where we are</h3>
        <p>{area.base}</p>
        <p>
          <a className="text-link" href={areaPath(area)}>
            More on {area.place}
          </a>
        </p>
      </SplitStory>
      <FaqList faqs={faqs} title={`Questions about working with us in ${zip}`} />
      {nearbyPages.length > 0 && (
        <section className="section wrap" aria-labelledby="zip-nearby-title">
          <div className="section-head section-head--row" data-reveal>
            <h2 id="zip-nearby-title">Other ZIP codes in {area.place}</h2>
            <Button href="/areas" size="md" tone="outline">
              All areas we serve <ArrowIcon />
            </Button>
          </div>
          <Rail
            label={"Other ZIP codes in " + area.place}
            items={nearbyPages.map((z) => {
              const other = zipPage(area.slug + "-" + z);
              return { href: zipPath(z), title: area.place + " " + z, text: other ? listOf(other.places) : "", picture: zipPicture(z, area.slug) };
            })}
          />
        </section>
      )}
      <CtaSection site={site} title={`Get a quote for marketing in *${area.place} ${zip}*`} />
      <JsonLd
        nodes={[
          webPageLd(path, heading, description),
          breadcrumbLd([crumbs[0], crumbs[1], { label: zip, href: path }]),
          {
            "@type": "Service",
            "@id": abs(path) + "#service",
            name: heading,
            serviceType: "Digital marketing",
            description,
            url: abs(path),
            provider: { "@id": abs("/") + "#organization" },
            areaServed: { "@type": "Place", name: `${area.place} ${zip}`, address: { "@type": "PostalAddress", postalCode: zip, addressRegion: area.state, addressCountry: "US" } },
          },
          faqLd(faqs),
        ]}
      />
    </main>
  );
}
