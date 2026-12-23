import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import QuoteRequest from "@/components/QuoteRequest";
import { notFound } from "next/navigation";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList, PageHeader } from "@/components/ui";
import { SERVICE_GROUP } from "@/lib/quote";
import { seoFor } from "@/lib/service-seo";
import { AREA_PAGES, areaPage, areaPath } from "@/lib/area-pages";
import { localPage, localPath } from "@/lib/local-pages";

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props) {
  const page = areaPage((await params).area);
  if (!page) notFound();
  return meta(page.title, page.description, areaPath(page));
}

export default async function AreaMarketing({ params }: Props) {
  const page = areaPage((await params).area);
  if (!page) notFound();
  const [services, site] = await Promise.all([getServices(), getSite()]);
  const path = areaPath(page);
  const quote = SERVICE_GROUP["digital-marketing"] ? "/quote?group=" + SERVICE_GROUP["digital-marketing"] : "/quote";
  const heading = "Digital marketing services in " + page.place;
  const localSeo = page.seoSlug ? localPage(page.seoSlug) : undefined;
  const crumbs = [{ label: "Services", href: "/services" }, { label: "Digital marketing", href: "/services/digital-marketing" }, { label: page.place }];
  return (
    <main id="main">
      <PageHeader crumbs={crumbs} label="Digital marketing" title={heading} intro={page.intro}>
        <Button href={quote}>
          Get a quote <ArrowIcon />
        </Button>
        <Button href="#quote-form" tone="outline">
          Ask a question
        </Button>
      </PageHeader>
      <section className="section wrap service-detail">
        <div className="card service-included" data-reveal>
          <h2>Where we work in {page.place}</h2>
          <ul className="check-list">
            {page.neighborhoods.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
          <h3>ZIP codes</h3>
          <p>{page.zips.join(", ")}</p>
          <Button href={quote} size="md">
            See packages and prices <ArrowIcon />
          </Button>
        </div>
        <div className="service-explanation" data-reveal>
          <article>
            <h2>{page.market.heading}</h2>
            {page.market.paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
          </article>
          <article>
            <h2>Where we are</h2>
            <p>{page.base}</p>
          </article>
        </div>
      </section>
      <QuoteRequest services={services.map((x) => x.title)} selected={services.find((x) => x.slug === "digital-marketing")?.title} title={`Request a free quote in ${page.place}`} />
      <section className="section wrap" aria-labelledby="area-who-title">
        <div className="section-head" data-reveal>
          <h2 id="area-who-title">Who we work with in {page.place}</h2>
        </div>
        <ol className="steps" data-reveal="stagger">
          {page.who.map((item, index) => (
            <li key={item.title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
        <div className="info-strip" data-reveal>
          <strong>What this can look like</strong>
          <p>{page.example}</p>
        </div>
      </section>
      <section className="section wrap" aria-labelledby="area-services-title">
        <div className="section-head" data-reveal>
          <h2 id="area-services-title">Services for {page.place} businesses</h2>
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
          {localSeo && (
            <a className="row-link" href={localPath(localSeo)}>
              <i className="service-icon" aria-hidden>
                <ServiceIcon service="seo" size={20} />
              </i>
              <h3>Local SEO in {localSeo.place}</h3>
              <span>How local search works here and where we focus first</span>
              <span className="row-arrow" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          )}
        </div>
      </section>
      <FaqList faqs={page.faqs} title={`Questions about digital marketing in ${page.place}`} />
      <section className="section wrap" aria-labelledby="area-others-title">
        <div className="section-head" data-reveal>
          <h2 id="area-others-title">Other areas we serve</h2>
        </div>
        <div className="row-list" data-reveal="stagger">
          {AREA_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
            <a className="row-link" href={areaPath(p)} key={p.slug}>
              <i className="service-icon" aria-hidden>
                <ServiceIcon service="digital-marketing" size={20} />
              </i>
              <h3>Digital marketing in {p.place}</h3>
              <span>{p.neighborhoods.slice(0, 3).join(", ")} and more</span>
              <span className="row-arrow" aria-hidden>
                <ArrowIcon />
              </span>
            </a>
          ))}
        </div>
        <Button href="/areas" size="md" tone="outline">
          All areas we serve <ArrowIcon />
        </Button>
      </section>
      <CtaSection site={site} title={`Get a quote for marketing in *${page.place}*`} />
      <JsonLd
        nodes={[
          webPageLd(path, heading, page.description),
          breadcrumbLd([...crumbs.slice(0, 2), { label: page.place, href: path }]),
          {
            "@type": "Service",
            "@id": abs(path) + "#service",
            name: heading,
            serviceType: "Digital marketing",
            description: page.description,
            url: abs(path),
            provider: { "@id": abs("/") + "#organization" },
            areaServed: { "@type": page.area.type, name: page.area.name },
          },
          faqLd(page.faqs),
        ]}
      />
    </main>
  );
}
