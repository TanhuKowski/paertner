import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import { serviceGuides } from "@/lib/service-guides";
import { notFound, permanentRedirect } from "next/navigation";
import { getPosts, getServices, getSite, cms } from "@/lib/cms";
import { breadcrumbLd, faqLd, meta, serviceLd, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { FloatCard, Marquee, PlanPanel, QuoteButton, Rail, Route, SceneHero, SplitStory } from "@/components/scene";
import { SERVICE_GROUP } from "@/lib/quote";
import { seoFor } from "@/lib/service-seo";
import { localPicture, postPicture, servicePicture, stock } from "@/lib/stock";
import { guidesFor } from "@/lib/service-posts";
import { LOCAL_PAGES, localPath } from "@/lib/local-pages";
import { AREA_PAGES, areaPath } from "@/lib/area-pages";

const SIDE_PHOTOS = [stock.intro[0], stock.intro[1], stock.intro[2], stock.book];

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
  const others = services.filter((t) => t.slug !== s.slug);
  const index = services.indexOf(s);
  return (
    <main id="main">
      <SceneHero
        picture={picture}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        eyebrow={s.short}
        title={seo.heading}
        intro={s.intro}
        facts={["Free 30 minute call", "Price agreed before work starts", "One team, one report"]}
        aside={
          <>
            <FloatCard title="What is included">
              <ul className="check-list">
                {s.deliverables.slice(0, 5).map((d, i) => (
                  <li key={i}>{d.label}</li>
                ))}
              </ul>
            </FloatCard>
            <FloatCard title="Works well with" tilt="b">
              <ul className="zip-chips">
                {others.slice(0, 3).map((t) => (
                  <li key={t.id}>
                    <a href={"/services/" + t.slug}>{t.title}</a>
                  </li>
                ))}
              </ul>
            </FloatCard>
          </>
        }
      >
        <QuoteButton service={s.title}>Ask about {name}</QuoteButton>
        <Button href={quote} tone="outline">
          See packages and prices
        </Button>
      </SceneHero>
      <Marquee items={s.deliverables.map((d) => d.label)} />
      <Marquee items={others.map((t) => t.title)} reverse />
      <SplitStory picture={SIDE_PHOTOS[index % SIDE_PHOTOS.length]} badge={<>{s.short}</>}>
        <h2>How we approach {name}</h2>
        <p>{s.approach}</p>
        <h3>What you get</h3>
        <p>{s.outcome}</p>
        {guide && (
          <>
            <h3>Who it is for</h3>
            <p>{guide.fit}</p>
          </>
        )}
        <h3>What is included</h3>
        <ul className="place-chips">
          {s.deliverables.map((d, i) => (
            <li key={i}>{d.label}</li>
          ))}
        </ul>
      </SplitStory>
      {guide && (
        <section className="section wrap" aria-labelledby="service-process-title">
          <div className="section-head section-head--row" data-reveal>
            <h2 id="service-process-title">How the work runs</h2>
            <QuoteButton service={s.title} size="md" />
          </div>
          <Route items={guide.steps} />
          <PlanPanel>{guide.example}</PlanPanel>
        </section>
      )}
      <FaqList faqs={seo.faqs} title={`Questions about ${name}`} />
      {guides.length > 0 && (
        <section className="section wrap" aria-labelledby="service-guides-title">
          <div className="section-head" data-reveal>
            <h2 id="service-guides-title">Guides on {name}</h2>
          </div>
          <Rail label={"Guides on " + name} items={guides.map((item) => ({ href: "/blog/" + item.slug, title: item.title, text: item.excerpt ?? "", picture: postPicture(item) }))} />
        </section>
      )}
      {s.slug === "digital-marketing" && (
        <section className="section wrap" aria-labelledby="marketing-areas-title">
          <div className="section-head section-head--row" data-reveal>
            <h2 id="marketing-areas-title">Digital marketing by area</h2>
            <Button href="/areas" size="md" tone="outline">
              All areas we serve <ArrowIcon />
            </Button>
          </div>
          <Rail label="Digital marketing by area" items={AREA_PAGES.map((p) => ({ href: areaPath(p), title: "Digital marketing in " + p.place, text: p.neighborhoods.slice(0, 3).join(", ") + " and more", picture: localPicture(p.slug) }))} />
        </section>
      )}
      {s.slug === "seo" && (
        <section className="section wrap" aria-labelledby="local-areas-title">
          <div className="section-head" data-reveal>
            <h2 id="local-areas-title">Local SEO by area</h2>
          </div>
          <Rail label="Local SEO by area" items={LOCAL_PAGES.map((p) => ({ href: localPath(p), title: "SEO services in " + p.place, text: p.neighborhoods.slice(0, 3).join(", ") + " and more", picture: localPicture(p.slug) }))} />
        </section>
      )}
      <section className="section wrap" aria-labelledby="related-title">
        <div className="section-head" data-reveal>
          <h2 id="related-title">Related services</h2>
        </div>
        <Rail label="Related services" items={others.map((t) => ({ href: "/services/" + t.slug, title: seoFor(t).heading, text: t.short, picture: servicePicture(t), icon: t.slug }))} />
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
