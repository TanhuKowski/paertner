import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import { FloatCard, Marquee, PlanPanel, QuoteButton, Rail, SceneHero, SplitStory, Route } from "@/components/scene";
import { localPicture, servicePicture, stock } from "@/lib/stock";
import { notFound } from "next/navigation";
import { getServices, getSite } from "@/lib/cms";
import { abs, breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { Button, CtaSection, FaqList } from "@/components/ui";
import { SERVICE_GROUP } from "@/lib/quote";
import { seoFor } from "@/lib/service-seo";
import { AREA_PAGES, areaPage, areaPath } from "@/lib/area-pages";
import { localPage, localPath } from "@/lib/local-pages";

const STATE_NAME = { VA: "Northern Virginia", DC: "Washington, DC", MD: "Maryland" } as const;
const SIDE_PHOTOS = [stock.services["digital-marketing"], stock.intro[0], stock.services["social-media"], stock.intro[1], stock.services["websites-web-apps"]];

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
  const index = AREA_PAGES.indexOf(page);
  const marketing = services.find((x) => x.slug === "digital-marketing")?.title;
  const quote = SERVICE_GROUP["digital-marketing"] ? "/quote?group=" + SERVICE_GROUP["digital-marketing"] : "/quote";
  const heading = "Digital marketing services in " + page.place;
  const localSeo = page.seoSlug ? localPage(page.seoSlug) : undefined;
  const crumbs = [{ label: "Services", href: "/services" }, { label: "Digital marketing", href: "/services/digital-marketing" }, { label: page.place }];
  return (
    <main id="main">
      <SceneHero
        picture={localPicture(page.slug)}
        crumbs={crumbs}
        eyebrow={"Digital marketing in " + STATE_NAME[page.state]}
        title={heading}
        intro={page.intro}
        facts={["Based in Arlington, Virginia", "Free 30 minute call", "Price agreed before work starts"]}
        aside={
          <>
            <FloatCard title={"ZIP codes we cover in " + page.place}>
              <ul className="zip-chips">
                {page.zips.map((z) => (
                  <li key={z}>{z}</li>
                ))}
              </ul>
            </FloatCard>
            <FloatCard title="Neighborhoods" tilt="b">
              <ul className="check-list">
                {page.neighborhoods.slice(0, 5).map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </FloatCard>
          </>
        }
      >
        <QuoteButton service={marketing} />
        <Button href={quote} tone="outline">
          See packages and prices
        </Button>
      </SceneHero>
      <Marquee items={page.neighborhoods} />
      <Marquee items={page.zips.map((z) => page.place + " " + z)} reverse />
      <SplitStory
        picture={SIDE_PHOTOS[index % SIDE_PHOTOS.length]}
        badge={
          <>
            <b>{page.zips.length}</b> ZIP codes and {page.neighborhoods.length} neighborhoods covered
          </>
        }
      >
        <h2>{page.market.heading}</h2>
        {page.market.paragraphs.map((text, i) => (
          <p key={i}>{text}</p>
        ))}
        <h3>Where we work in {page.place}</h3>
        <ul className="place-chips">
          {page.neighborhoods.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
        <h3>Where we are</h3>
        <p>{page.base}</p>
      </SplitStory>
      <section className="section wrap" aria-labelledby="area-who-title">
        <div className="section-head" data-reveal>
          <h2 id="area-who-title">Who we work with in {page.place}</h2>
        </div>
        <Route items={page.who} icons="audience" />
        <PlanPanel>{page.example}</PlanPanel>
      </section>
      <section className="section wrap" aria-labelledby="area-services-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="area-services-title">Services for {page.place} businesses</h2>
          <QuoteButton service={marketing} size="md" />
        </div>
        <Rail
          label={"Services for " + page.place + " businesses"}
          items={[
            ...(localSeo ? [{ href: localPath(localSeo), title: "Local SEO in " + localSeo.place, text: "How local search works here and where we focus first", picture: localPicture(page.slug), icon: "seo" }] : []),
            ...services.map((s) => ({ href: "/services/" + s.slug, title: seoFor(s).heading, text: s.short, picture: servicePicture(s), icon: s.slug })),
          ]}
        />
      </section>
      <FaqList faqs={page.faqs} title={`Questions about digital marketing in ${page.place}`} />
      <section className="section wrap" aria-labelledby="area-others-title">
        <div className="section-head section-head--row" data-reveal>
          <h2 id="area-others-title">Other areas we serve</h2>
          <Button href="/areas" size="md" tone="outline">
            All areas we serve <ArrowIcon />
          </Button>
        </div>
        <Rail
          label="Other areas we serve"
          items={AREA_PAGES.filter((p) => p.slug !== page.slug).map((p) => ({ href: areaPath(p), title: "Digital marketing in " + p.place, text: p.neighborhoods.slice(0, 3).join(", ") + " and more", picture: localPicture(p.slug) }))}
        />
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
