import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import ServiceAreaPage, { serviceAreaMeta } from "@/components/ServiceAreaPage";
import { getPosts, getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { FloatCard, Marquee, PlanPanel, QuoteButton, Rail, Route, SceneHero, SplitStory } from "@/components/scene";
import { SERVICE_GROUP } from "@/lib/quote";
import { pairPicture, postPicture, stock } from "@/lib/stock";
import { guidesFor } from "@/lib/service-posts";
import { LOCAL_PAGES, localPage, localPath } from "@/lib/local-pages";

type Props = { params: Promise<{ area: string }> };

export async function generateMetadata({ params }: Props) {
  const { area } = await params;
  const page = localPage(area);
  if (!page) return serviceAreaMeta("seo", area);
  return meta(page.title, page.description, localPath(page));
}

export default async function LocalSeo({ params }: Props) {
  const { area } = await params;
  const page = localPage(area);
  if (!page) return <ServiceAreaPage service="seo" area={area} />;
  const [services, site, posts] = await Promise.all([getServices(), getSite(), getPosts()]);
  const seo = services.find((s) => s.slug === "seo");
  const path = localPath(page);
  const quote = SERVICE_GROUP.seo ? "/quote?group=" + SERVICE_GROUP.seo : "/quote";
  const heading = "SEO services in " + page.place;
  const guides = guidesFor("seo", posts);
  return (
    <main id="main">
      <SceneHero
        picture={pairPicture("seo", page.slug)}
        crumbs={[{ label: "Services", href: "/services" }, { label: "SEO", href: "/services/seo" }, { label: page.place }]}
        eyebrow="Local SEO"
        title={heading}
        intro={page.intro}
        facts={["Google Search and Maps", "Free 30 minute call", "Price agreed before work starts"]}
        aside={
          <>
            <FloatCard title={"Areas we cover in " + page.place}>
              <ul className="check-list">
                {page.neighborhoods.slice(0, 5).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </FloatCard>
            <FloatCard title="Where we focus first" tilt="b">
              <ul className="zip-chips">
                {page.focus.map((f) => (
                  <li key={f.title}>{f.title}</li>
                ))}
              </ul>
            </FloatCard>
          </>
        }
      >
        <QuoteButton service={seo?.title}>Ask about SEO</QuoteButton>
        <Button href={quote} tone="outline">
          See packages and prices
        </Button>
      </SceneHero>
      <Marquee items={page.neighborhoods} />
      <Marquee items={page.focus.map((f) => f.title)} reverse />
      <SplitStory picture={stock.services.seo} badge={<>Local SEO in {page.place}</>}>
        <h2>{page.market.heading}</h2>
        {page.market.paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
        <h3>Areas we cover in {page.place}</h3>
        <ul className="place-chips">
          {page.neighborhoods.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <h3>Where we are</h3>
        <p>{page.base}</p>
      </SplitStory>
      <section className="section wrap" aria-labelledby="local-focus-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="local-focus-title">Where we focus first</h2>
          <QuoteButton service={seo?.title} size="md" />
        </div>
        <Route items={page.focus} icons="focus" />
        <PlanPanel>{page.example}</PlanPanel>
      </section>
      {seo && (
        <SplitStory flip picture={stock.services["business-analysis"]} badge={<>What the SEO service includes</>}>
          <h2>How we approach SEO</h2>
          <p>{seo.approach}</p>
          <h3>What you get</h3>
          <p>{seo.outcome}</p>
          <h3>What the SEO service includes</h3>
          <ul className="place-chips">
            {seo.deliverables.map((d, i) => (
              <li key={i}>{d.label}</li>
            ))}
          </ul>
          <div className="btn-row">
            <Button href="/services/seo" size="md" tone="outline">
              About the SEO service <ArrowIcon />
            </Button>
          </div>
        </SplitStory>
      )}
      <FaqList faqs={page.faqs} title={`Questions about SEO in ${page.place}`} />
      {guides.length > 0 && (
        <section className="section wrap" aria-labelledby="local-guides-title">
          <div className="section-head" data-reveal>
            <h2 id="local-guides-title">Guides on local SEO</h2>
          </div>
          <Rail label="Guides on local SEO" items={guides.map((item) => ({ href: "/blog/" + item.slug, title: item.title, text: item.excerpt ?? "", picture: postPicture(item) }))} />
        </section>
      )}
      <section className="section wrap" aria-labelledby="local-areas-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="local-areas-title">Other areas we serve</h2>
          <Button href="/areas" size="md" tone="outline">
            All areas we serve <ArrowIcon />
          </Button>
        </div>
        <Rail label="Other areas we serve" items={LOCAL_PAGES.filter((p) => p.slug !== page.slug).map((p) => ({ href: localPath(p), title: "SEO services in " + p.place, text: p.neighborhoods.slice(0, 3).join(", ") + " and more", picture: pairPicture("seo", p.slug) }))} />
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
