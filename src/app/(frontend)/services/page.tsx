import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import { Button, CtaBand, CtaSection, LinkArrow, PageHeader, Photo } from "@/components/ui";
import { getServices, getSite, getPage } from "@/lib/cms";
import { abs, breadcrumbLd, meta, webPageLd } from "@/lib/seo";
import { seoFor } from "@/lib/service-seo";
import { servicePicture } from "@/lib/stock";

const DESCRIPTION = "Digital marketing, SEO, social media, paid advertising, brand content, websites, web apps and business analysis from Paertner. See what each service includes.";
export const generateMetadata = () => meta("Digital marketing and web services", DESCRIPTION, "/services");

export default async function Services() {
  const [services, site, page] = await Promise.all([getServices(), getSite(), getPage("services")]);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Services" }]} label="Services" title="Digital marketing and web services" intro={page?.intro || DESCRIPTION}>
        <Button href="/quote">
          Get a quote <ArrowIcon />
        </Button>
        <Button href="/book" tone="outline">
          Ask a question
        </Button>
      </PageHeader>
      <section className="service-index wrap" aria-label="Our services">
        {services.map((s, i) => (
          <article className={"service-feature card" + (i % 2 ? " service-feature--flip" : "")} key={s.id} data-reveal>
            <a href={"/services/" + s.slug} className="service-feature-media" tabIndex={-1} aria-hidden>
              <Photo picture={servicePicture(s)} sizes="(max-width: 900px) 100vw, 45vw" priority={i === 0} />
            </a>
            <div className="service-feature-copy">
              <i className="service-icon service-icon--lg" aria-hidden>
                <ServiceIcon service={s.slug} size={26} />
              </i>
              <h2>
                <a href={"/services/" + s.slug}>{seoFor(s).heading}</a>
              </h2>
              <p>{s.intro}</p>
              <ul className="check-list">
                {s.deliverables.map((d) => (
                  <li key={d.label}>{d.label}</li>
                ))}
              </ul>
              <LinkArrow href={"/services/" + s.slug}>More about {s.title.toLowerCase() === "seo" ? "SEO" : s.title.toLowerCase()}</LinkArrow>
            </div>
          </article>
        ))}
      </section>
      <CtaBand title="One service or the whole plan" body="Pick a package, see the estimate and book a free 30 minute call." />
      <CtaSection site={site} />
      <JsonLd
        nodes={[
          webPageLd("/services", "Digital marketing and web services", DESCRIPTION, "CollectionPage"),
          breadcrumbLd([{ label: "Services", href: "/services" }]),
          { "@type": "ItemList", itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: seoFor(s).heading, url: abs("/services/" + s.slug) })) },
        ]}
      />
    </main>
  );
}
