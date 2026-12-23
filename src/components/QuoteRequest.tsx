import ArrowIcon from "@/components/ArrowIcon";
import ContactForm from "@/components/ContactForm";

const POINTS = ["Free and without obligation", "A reply by email, usually within one business day", "The plan and the price are agreed before any work starts"];

/** A short quote form on the page itself, so a visitor can ask without leaving it. Hero buttons link to #quote-form. */
export default function QuoteRequest({ services, selected = "", title = "Request a free quote", body = "Tell us what you need in a few lines. Our team reads every request and replies with next steps." }: { services: string[]; selected?: string; title?: string; body?: string }) {
  return (
    <section className="section wrap quote-request" id="quote-form" aria-labelledby="quote-form-title">
      <div className="quote-request-copy" data-reveal>
        <h2 id="quote-form-title">{title}</h2>
        <p>{body}</p>
        <ul className="check-list">
          {POINTS.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
        <a className="quote-request-alt" href="/quote">
          Or choose a package and see an estimate <ArrowIcon />
        </a>
      </div>
      <div className="card quote-request-card" data-reveal data-quote-cta>
        <ContactForm services={services} selected={selected} compact submitLabel="Request a quote" />
      </div>
    </section>
  );
}
