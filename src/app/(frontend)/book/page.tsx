import { EnvelopeSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import ArrowIcon from "@/components/ArrowIcon";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { Button, FaqList, PageHeader, Photo } from "@/components/ui";
import { getSite, getPage, getServices } from "@/lib/cms";
import { breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";
import { picture, stock } from "@/lib/stock";

const DESCRIPTION = "Contact Paertner about digital marketing, SEO, a website or a web application. Send a message and our team replies by email, or get a quote online.";
export const generateMetadata = () => meta("Contact Paertner: talk to our marketing and web team", DESCRIPTION, "/book");

export default async function Book({ searchParams }: { searchParams: Promise<{ service?: string; sent?: string; error?: string }> }) {
  const [site, services, query, page] = await Promise.all([getSite(), getServices(), searchParams, getPage("book")]);
  const scheduler = site.bookingURL && /^https:\/\//.test(site.bookingURL) ? site.bookingURL : "";
  return (
    <main id="main">
      <PageHeader crumbs={[{ label: "Contact" }]} label="Contact" title="Talk to Paertner" intro={page?.intro || site.ctaBody} />
      <section className="book-layout wrap">
        <div id="contact-form" className="card book-form">
          <h2>Send us a message</h2>
          {query.error && (
            <p role="alert" className="form-status error">
              Please check your details, accept the privacy notice, and try again.
            </p>
          )}
          <ContactForm services={services.map((s) => s.title)} selected={query.service} sent={query.sent === "1"} submitLabel="Send message" />
        </div>
        <aside className="book-aside">
          <div className="card">
            <h2>What happens next</h2>
            <ol className="next-steps">
              <li>
                <span>1</span>
                <p>
                  <strong>You send the details.</strong> A few lines about your business and what you have in mind.
                </p>
              </li>
              <li>
                <span>2</span>
                <p>
                  <strong>We reply by email.</strong> Usually within one business day, with questions or a time to talk.
                </p>
              </li>
              <li>
                <span>3</span>
                <p>
                  <strong>We agree the plan.</strong> Scope and price are settled with you before any work starts.
                </p>
              </li>
            </ol>
          </div>
          <div className="card book-contact">
            <a href={"mailto:" + site.email}>
              <EnvelopeSimple size={22} aria-hidden /> {site.email}
            </a>
            <p>
              <MapPin size={22} aria-hidden /> Arlington, Virginia
            </p>
            <Button href={scheduler || "/quote"} size="md">
              {scheduler ? "Choose a time" : "See packages and get a quote"} <ArrowIcon />
            </Button>
          </div>
          <div className="book-picture">
            <Photo picture={picture(page?.image, stock.book)} sizes="(max-width: 900px) 100vw, 420px" />
          </div>
        </aside>
      </section>
      <FaqList faqs={site.faqs} title="Before we begin" />
      <JsonLd nodes={[webPageLd("/book", "Contact Paertner", DESCRIPTION, "ContactPage"), breadcrumbLd([{ label: "Contact", href: "/book" }]), ...(site.faqs.length ? [faqLd(site.faqs)] : [])]} />
    </main>
  );
}
