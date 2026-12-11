import { CheckCircle } from "@phosphor-icons/react/dist/ssr";
import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import { Button, CtaSection, PageHeader, Photo } from "@/components/ui";
import { getSite } from "@/lib/cms";
import { breadcrumbLd, meta, webPageLd } from "@/lib/seo";
import { picture, stock } from "@/lib/stock";

const DESCRIPTION = "Meet Paertner, a digital marketing and web development agency in Arlington, Virginia, built around one idea: strategy and craft at the same table.";
export const generateMetadata = () => meta("About Paertner, our studio and how we work", DESCRIPTION, "/studio");

export default async function Studio() {
  const site = await getSite();
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Studio" }]} label="About Paertner" title={site.studioTitle} intro={site.studioBody}>
        <Button href="/quote">
          Get a quote <ArrowIcon />
        </Button>
        <Button href="/services" tone="outline">
          See our services
        </Button>
      </PageHeader>
      <div className="wrap">
        <div className="page-photo">
          <Photo picture={picture(site.studioImage, stock.studio)} priority sizes="(max-width: 1400px) 100vw, 1320px" />
        </div>
      </div>
      <section className="section wrap" aria-labelledby="principles-title">
        <div className="section-head" data-reveal>
          <span className="section-label">The way we see it</span>
          <h2 id="principles-title">What we believe in</h2>
        </div>
        <div className="why-grid" data-reveal>
          {site.principles.map((v) => (
            <article className="card" key={v.title}>
              <CheckCircle size={28} weight="fill" aria-hidden />
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section wrap" aria-labelledby="studio-method-title">
        <div className="section-head" data-reveal>
          <span className="section-label">How we get there</span>
          <h2 id="studio-method-title">{site.methodTitle}</h2>
        </div>
        <ol className="steps" data-reveal>
          {site.methodSteps.map((step, i) => (
            <li className="card" key={step.title}>
              <span className="step-number">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <CtaSection site={site} />
      <JsonLd nodes={[webPageLd("/studio", "About Paertner", DESCRIPTION, "AboutPage"), breadcrumbLd([{ label: "Studio", href: "/studio" }])]} />
    </main>
  );
}
