import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import { Button, CtaBand, CtaSection, PageHeader, Photo } from "@/components/ui";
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
      <section className="svc-list wrap" aria-label="Our services">
        {services.map((s, i) => (
          <a className="svc-row" href={"/services/" + s.slug} key={s.id} data-reveal>
            <span className="svc-num" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="svc-main">
              <h2>{seoFor(s).heading}</h2>
              <span className="svc-intro">{s.intro}</span>
              <span className="svc-tags">
                {s.deliverables.slice(0, 4).map((d) => (
                  <span key={d.label}>{d.label}</span>
                ))}
              </span>
            </span>
            <span className="svc-photo">
              <Photo picture={servicePicture(s)} sizes="(max-width: 900px) 100vw, 340px" priority={i === 0} />
              <i className="service-badge" aria-hidden>
                <ServiceIcon service={s.slug} size={22} />
              </i>
            </span>
            <span className="svc-go" aria-hidden>
              <ArrowIcon />
            </span>
          </a>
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
