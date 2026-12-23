import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import JsonLd from "@/components/JsonLd";
import QuoteRequest from "@/components/QuoteRequest";
import { serviceGuides } from "@/lib/service-guides";
import { notFound, permanentRedirect } from "next/navigation";
import { getPosts, getServices, getSite, cms } from "@/lib/cms";
import { breadcrumbLd, faqLd, meta, serviceLd, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList, PageHeader, Photo } from "@/components/ui";
import { SERVICE_GROUP } from "@/lib/quote";
import { seoFor } from "@/lib/service-seo";
import { postPicture, servicePicture } from "@/lib/stock";
import { guidesFor } from "@/lib/service-posts";
import { LOCAL_PAGES, localPath } from "@/lib/local-pages";
import { AREA_PAGES, areaPath } from "@/lib/area-pages";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const s = (await getServices()).find((s) => s.slug === slug);
  if (!s) return meta("Service not found", "This service is not available.");
  const seo = seoFor(s);
  return meta(seo.title, seo.description, "/services/" + s.slug, servicePicture(s).src, s);
}

export default async function Service({ params }: Props) {
  const { slug } = await params;
  const [services, site, posts] = await Promise.all([getServices(), getSite(), getPosts()]);
  const s = services.find((s) => s.slug === slug);
  if (!s) {
    const r = await (await cms()).find({ collection: "redirects", where: { from: { equals: "/services/" + slug } }, limit: 1 });
    if (r.docs[0]?.to) permanentRedirect(r.docs[0].to);
    notFound();
  }
  const seo = seoFor(s);
  const guide = serviceGuides[s.slug];
  const picture = servicePicture(s);
  const quote = SERVICE_GROUP[s.slug] ? "/quote?group=" + SERVICE_GROUP[s.slug] : "/quote";
  const name = s.title.toLowerCase() === "seo" ? "SEO" : s.title.toLowerCase();
  const guides = guidesFor(s.slug, posts);
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]} label={s.short} title={seo.heading} intro={s.intro}>
        <Button href={quote}>
          Get a quote <ArrowIcon />
        </Button>
        <Button href="#quote-form" tone="outline">
          Ask about {name}
        </Button>
      </PageHeader>
      <div className="wrap">
        <div className="page-photo">
          <Photo picture={picture} priority sizes="(max-width: 1400px) 100vw, 1320px" />
        </div>
      </div>
      <section className="section wrap service-detail">
        <div className="card service-included" data-reveal>
          <h2>What is included</h2>
          <ul className="check-list">
            {s.deliverables.map((d, i) => (
              <li key={i}>{d.label}</li>
            ))}
          </ul>
          <Button href={quote} size="md">
            See packages and prices <ArrowIcon />
          </Button>
        </div>
        <div className="service-explanation" data-reveal>
          <article>
            <h2>How we approach {name}</h2>
            <p>{s.approach}</p>
          </article>
          <article>
            <h2>What you get</h2>
            <p>{s.outcome}</p>
          </article>
          {guide && (
            <article>
              <h2>Who it is for</h2>
              <p>{guide.fit}</p>
            </article>
          )}
        </div>
      </section>
      <QuoteRequest services={services.map((x) => x.title)} selected={s.title} title={`Request a free quote for ${name}`} />
      {guide && (
        <section className="section wrap" aria-labelledby="service-process-title">
          <div className="section-head" data-reveal>
              <h2 id="service-process-title">How the work runs</h2>
          </div>
          <ol className="steps" data-reveal="stagger">
            {guide.steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <div className="info-strip" data-reveal>
            <strong>What this can look like</strong>
            <p>{guide.example}</p>
          </div>
        </section>
      )}
      <FaqList faqs={seo.faqs} title={`Questions about ${name}`} />
      {guides.length > 0 && (
        <section className="section wrap" aria-labelledby="service-guides-title">
          <div className="section-head" data-reveal>
            <h2 id="service-guides-title">Guides on {name}</h2>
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
      {s.slug === "digital-marketing" && (
        <section className="section wrap" aria-labelledby="marketing-areas-title">
          <div className="section-head" data-reveal>
            <h2 id="marketing-areas-title">Digital marketing by area</h2>
          </div>
          <div className="row-list" data-reveal="stagger">
            {AREA_PAGES.map((p) => (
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
        </section>
      )}
      {s.slug === "seo" && (
        <section className="section wrap" aria-labelledby="local-areas-title">
          <div className="section-head" data-reveal>
            <h2 id="local-areas-title">Local SEO by area</h2>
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
      )}
      <section className="section wrap" aria-labelledby="related-title">
        <div className="section-head" data-reveal>
          <h2 id="related-title">Related services</h2>
        </div>
        <div className="row-list" data-reveal="stagger">
          {services
            .filter((t) => t.slug !== s.slug)
            .map((t) => (
              <a className="row-link" href={"/services/" + t.slug} key={t.id}>
                <i className="service-icon" aria-hidden>
                  <ServiceIcon service={t.slug} size={20} />
                </i>
                <h3>{seoFor(t).heading}</h3>
                <span>{t.short}</span>
                <span className="row-arrow" aria-hidden>
                  <ArrowIcon />
                </span>
              </a>
            ))}
        </div>
      </section>
      <CtaSection site={site} title={`Get a quote for *${name}*`} />
      <JsonLd
        nodes={[
          webPageLd("/services/" + s.slug, seo.heading, seo.description),
          breadcrumbLd([{ label: "Services", href: "/services" }, { label: s.title, href: "/services/" + s.slug }]),
          serviceLd(s, seo.heading, picture.src),
          ...(seo.faqs.length ? [faqLd(seo.faqs)] : []),
        ]}
      />
    </main>
  );
}
