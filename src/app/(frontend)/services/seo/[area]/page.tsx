import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import QuoteRequest from "@/components/QuoteRequest";
import { notFound } from "next/navigation";
import { getPosts, getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList, PageHeader, Photo } from "@/components/ui";
import { SERVICE_GROUP } from "@/lib/quote";
import { postPicture } from "@/lib/stock";
import { guidesFor } from "@/lib/service-posts";
import { LOCAL_PAGES, localPage, localPath } from "@/lib/local-pages";

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props) {
  const page = localPage((await params).area);
  if (!page) notFound();
  return meta(page.title, page.description, localPath(page));
}

export default async function LocalSeo({ params }: Props) {
  const page = localPage((await params).area);
  if (!page) notFound();
  const [services, site, posts] = await Promise.all([getServices(), getSite(), getPosts()]);
  const seo = services.find((s) => s.slug === "seo");
  const path = localPath(page);
  const quote = SERVICE_GROUP.seo ? "/quote?group=" + SERVICE_GROUP.seo : "/quote";
  const heading = "SEO services in " + page.place;
  const guides = guidesFor("seo", posts);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Services", href: "/services" }, { label: "SEO", href: "/services/seo" }, { label: page.place }]} label="Local SEO" title={heading} intro={page.intro}>
        <Button href={quote}>
          Get a quote <ArrowIcon />
        </Button>
        <Button href="#quote-form" tone="outline">
          Ask about SEO
        </Button>
      </PageHeader>
      <section className="section wrap service-detail">
        <div className="card service-included" data-reveal>
          <h2>Areas we cover in {page.place}</h2>
          <ul className="check-list">
            {page.neighborhoods.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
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
      <QuoteRequest services={services.map((x) => x.title)} selected={seo?.title} title={`Request a free quote for SEO in ${page.place}`} />
      <section className="section wrap" aria-labelledby="local-focus-title">
        <div className="section-head" data-reveal>
          <h2 id="local-focus-title">Where we focus first</h2>
        </div>
        <ol className="steps" data-reveal="stagger">
          {page.focus.map((step, index) => (
            <li key={step.title}>
              <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="info-strip" data-reveal>
          <strong>What this can look like</strong>
          <p>{page.example}</p>
        </div>
      </section>
      {seo && (
        <section className="section wrap service-detail">
          <div className="card service-included" data-reveal>
            <h2>What the SEO service includes</h2>
            <ul className="check-list">
              {seo.deliverables.map((d, i) => (
                <li key={i}>{d.label}</li>
              ))}
            </ul>
            <Button href="/services/seo" size="md" tone="outline">
              About the SEO service <ArrowIcon />
            </Button>
          </div>
          <div className="service-explanation" data-reveal>
            <article>
              <h2>How we approach SEO</h2>
              <p>{seo.approach}</p>
            </article>
            <article>
              <h2>What you get</h2>
              <p>{seo.outcome}</p>
            </article>
          </div>
        </section>
      )}
      <FaqList faqs={page.faqs} title={`Questions about SEO in ${page.place}`} />
      {guides.length > 0 && (
        <section className="section wrap" aria-labelledby="local-guides-title">
          <div className="section-head" data-reveal>
            <h2 id="local-guides-title">Guides on local SEO</h2>
          </div>
          <div className="post-grid">
            {guides.map((item) => (
              <a className="post-card card" href={"/blog/" + item.slug} key={item.id}>
                <span className="post-card-photo">
                  <Photo picture={postPicture(item)} sizes="(max-width: 760px) 100vw, 33vw" />
                </span>
                <span className="post-card-body">
                  <h3>{item.title}</h3>
                  <span>{item.excerpt}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}
      <section className="section wrap" aria-labelledby="local-areas-title">
        <div className="section-head" data-reveal>
          <h2 id="local-areas-title">Other areas we serve</h2>
        </div>
        <div className="row-list" data-reveal="stagger">
          {LOCAL_PAGES.filter((p) => p.slug !== page.slug).map((p) => (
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
      <CtaSection site={site} title={`Get a quote for SEO in *${page.place}*`} />
      <JsonLd
        nodes={[
          webPageLd(path, heading, page.description),
          breadcrumbLd([{ label: "Services", href: "/services" }, { label: "SEO", href: "/services/seo" }, { label: page.place, href: path }]),
          {
            "@type": "Service",
            "@id": abs(path) + "#service",
            name: heading,
            serviceType: "Local SEO",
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
