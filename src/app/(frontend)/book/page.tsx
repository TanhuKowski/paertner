import { MapPin } from "@phosphor-icons/react/dist/ssr";
import ArrowIcon from "@/components/ArrowIcon";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { Breadcrumb, FaqList, LinkArrow, Marked } from "@/components/ui";
import { getSite, getPage, getServices } from "@/lib/cms";
import { breadcrumbLd, faqLd, meta, webPageLd } from "@/lib/seo";

const DESCRIPTION = "Contact Paertner about digital marketing, SEO, a website or a web application. Send a message and our team replies by email, or get a quote online.";
export const generateMetadata = () => meta("Contact Paertner: talk to our marketing and web team", DESCRIPTION, "/book");

export default async function Book({ searchParams }: { searchParams: Promise<{ service?: string; sent?: string; error?: string }> }) {
  const [site, services, query, page] = await Promise.all([getSite(), getServices(), searchParams, getPage("book")]);
  const scheduler = site.bookingURL && /^https:\/\//.test(site.bookingURL) ? site.bookingURL : "";
  return (
    <main id="main">
      <section className="contact wrap">
        <div className="contact-copy">
          <Breadcrumb items={[{ label: "Contact" }]} />
          <h1>
            <Marked text="Talk to *Paertner*" />
          </h1>
          <p className="page-lede">{page?.intro || site.ctaBody}</p>
          <a className="contact-mail" href={"mailto:" + site.email}>
            {site.email} <ArrowIcon />
          </a>
          <p className="contact-place">
            <MapPin size={20} aria-hidden /> Arlington, Virginia. Working with businesses across the United States.
          </p>
          <ol className="contact-steps">
            <li>
              <span aria-hidden>01</span>
              <p>
                <strong>You send the details.</strong> A few lines about your business and what you have in mind.
              </p>
            </li>
            <li>
              <span aria-hidden>02</span>
              <p>
                <strong>We reply by email.</strong> Usually within one business day, with questions or a time to talk.
              </p>
            </li>
            <li>
              <span aria-hidden>03</span>
              <p>
                <strong>We agree the plan.</strong> Scope and price are settled with you before any work starts.
              </p>
            </li>
          </ol>
          <LinkArrow href={scheduler || "/quote"}>{scheduler ? "Choose a time for a call" : "Prefer a price first? See packages and get a quote"}</LinkArrow>
          <FaqList faqs={site.faqs} title="Before we begin" stack />
        </div>
        <div id="contact-form" className="card contact-panel">
          <h2>Send us a message</h2>
          {query.error && (
            <p role="alert" className="form-status error">
              Please check your details, accept the privacy notice, and try again.
            </p>
          )}
          <ContactForm services={services.map((s) => s.title)} selected={query.service} sent={query.sent === "1"} submitLabel="Send message" />
        </div>
      </section>
      <JsonLd nodes={[webPageLd("/book", "Contact Paertner", DESCRIPTION, "ContactPage"), breadcrumbLd([{ label: "Contact", href: "/book" }]), ...(site.faqs.length ? [faqLd(site.faqs)] : [])]} />
    </main>
  );
}
