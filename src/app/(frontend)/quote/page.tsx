import ArrowIcon from "@/components/ArrowIcon";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Check, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import { Breadcrumb, Button, Marked } from "@/components/ui";
import { getQuoteCatalog, quoteConfigured } from "@/lib/dashboard-quote";
import { getSite } from "@/lib/cms";
import { breadcrumbLd, meta, webPageLd } from "@/lib/seo";
import type { QuoteCatalog } from "@/lib/quote";

const DESCRIPTION = "Choose a Paertner package or a custom plan, see the estimate, and pick a time for a free 30 minute call. Price agreed before any work starts.";
export const generateMetadata = () => meta("Get a free quote: packages and prices", DESCRIPTION, "/quote");

/** The quote request (docs/13-sales-and-payments.md in paertner Dashboard): packages from the app, a meeting slot, the details. */
export default async function Quote({ searchParams }: { searchParams: Promise<{ group?: string }> }) {
  const [site, { group }] = await Promise.all([getSite(), searchParams]);
  let catalog: QuoteCatalog | null = null;
  if (quoteConfigured()) {
    try {
      catalog = await getQuoteCatalog();
    } catch {
      catalog = null;
    }
  }
  const initialGroup = group && /^[a-z0-9-]{1,60}$/.test(group) ? group : undefined;
  const email = site.email || "hello@paertner.com";
  return (
    <main id="main" className="quote-page">
      <section className="quote-top wrap">
        <Breadcrumb items={[{ label: "Get a quote" }]} />
        <div className="quote-top-row">
          <div>
            <h1>
              <Marked text="Build your plan, get a *free quote*" />
            </h1>
            <p className="page-lede">Add what you need, watch the estimate change, and pick a time for a free 30 minute call.</p>
            <ul className="qf-facts">
              {["Free 30 minute call", "Price agreed before work starts", "Reply within one business day"].map((f) => (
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
      <section className="wrap quote-section">
        {catalog && catalog.groups.length > 0 ? (
          <QuoteForm catalog={catalog} initialGroup={initialGroup} />
        ) : (
          <div className="card quote-resting" role="alert">
            <h2>The quote form is resting for a moment</h2>
            <p>
              Write to <a href={"mailto:" + email}>{email}</a> or send us a message, and we will reply by email.
            </p>
            <Button href="/book">
              Send a message <ArrowIcon />
            </Button>
          </div>
        )}
      </section>
      <JsonLd nodes={[webPageLd("/quote", "Get a free quote", DESCRIPTION), breadcrumbLd([{ label: "Get a quote", href: "/quote" }])]} />
    </main>
  );
}
