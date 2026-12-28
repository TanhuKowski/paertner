import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/ContactForm";
import { Check, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumb, Marked } from "@/components/ui";
import { getServices, getSite } from "@/lib/cms";
import { breadcrumbLd, meta, webPageLd } from "@/lib/seo";
import { SERVICE_GROUP } from "@/lib/quote";

const DESCRIPTION = "Request a free quote from Paertner: choose a monthly plan or the services you need, leave your name and email, and we reply within one business day. Price agreed before any work starts.";
export const generateMetadata = () => meta("Get a free quote", DESCRIPTION, "/quote");

const NEXT = [
  ["You send the request.", "It takes about a minute."],
  ["We reply by email.", "Usually within one business day, with questions or a time to talk."],
  ["We agree the plan.", "The scope and the price are settled with you before any work starts."],
];

/** The quote request: one short form. A monthly plan or single services, the services, name and email. No prices. */
export default async function Quote({ searchParams }: { searchParams: Promise<{ group?: string }> }) {
  const [site, services, { group }] = await Promise.all([getSite(), getServices(), searchParams]);
  // Links from service pages carry ?group=: it chooses the service, or the monthly plan.
  const slug = services.some((s) => s.slug === group) ? group : Object.keys(SERVICE_GROUP).find((s) => SERVICE_GROUP[s] === group);
  const plan = group === "monthly-plans";
  const selected = plan ? "" : (services.find((s) => s.slug === slug)?.title ?? "");
  const email = site.email || "hello@paertner.com";
  return (
    <main id="main" className="quote-page">
      <section className="quote-top wrap">
        <Breadcrumb items={[{ label: "Get a quote" }]} />
        <div className="quote-top-row">
          <div>
            <h1>
              <Marked text="Get a *free quote*" />
            </h1>
            <p className="page-lede">Choose a monthly plan or the services you need, and leave your name and email. We reply with a plan and a price.</p>
            <ul className="qf-facts">
              {["Free and without obligation", "Price agreed before work starts", "Reply within one business day"].map((f) => (
                <li key={f}>
                  <Check size={14} weight="bold" aria-hidden /> {f}
                </li>
              ))}
            </ul>
          </div>
          <a className="pill-link" href={"mailto:" + email}>
            <EnvelopeSimple size={20} aria-hidden /> {email}
          </a>
        </div>
      </section>
      <section className="wrap quote-section quote-simple">
        <div id="quote-form" className="card quote-simple-form">
          <ContactForm services={services.map((s) => s.title)} selected={selected} plan={plan} quote submitLabel="Request a quote" />
        </div>
        <aside className="card quote-simple-next" aria-labelledby="quote-next">
          <h2 id="quote-next">What happens next</h2>
          <ul>
            {NEXT.map(([title, text]) => (
              <li key={title}>
                <Check size={16} weight="bold" aria-hidden />
                <p>
                  <strong>{title}</strong> {text}
                </p>
              </li>
            ))}
          </ul>
        </aside>
      </section>
      <JsonLd nodes={[webPageLd("/quote", "Get a free quote", DESCRIPTION), breadcrumbLd([{ label: "Get a quote", href: "/quote" }])]} />
    </main>
  );
}
