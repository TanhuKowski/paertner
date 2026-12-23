import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import Image from "next/image";
import { preload } from "react-dom";
import type { Site } from "@/lib/content";
import { stock, type Picture } from "@/lib/stock";
import { OpenChatButton } from "@/components/chat/OpenChatButton";
import { origin, SOCIAL_LINKS } from "@/lib/seo";

export function LinkArrow({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={"text-link " + className}>
      <span>{children}</span>
      <span aria-hidden>
        <ArrowIcon />
      </span>
    </a>
  );
}

/** The main action everywhere: a round lime button. `tone` light is the white outline beside it. */
export function Button({ href, children, tone = "main", size = "lg", className = "" }: { href: string; children: React.ReactNode; tone?: "main" | "outline" | "ghost"; size?: "md" | "lg"; className?: string }) {
  return (
    <a href={href} className={`btn btn--${tone} btn--${size} ${className}`}>
      {children}
    </a>
  );
}

const FILL = { position: "absolute", inset: 0, width: "100%", height: "100%" } as const;

/** The sizes a stock photo exists in, as a srcset. The last width is the full file. */
const stockSrcSet = (src: string, widths: number[]) => {
  const base = src.replace(/\.webp$/, "");
  return widths.map((w, i) => `${i === widths.length - 1 ? src : `${base}.${w}.webp`} ${w}w`).join(", ");
};

/**
 * A photo that fills its frame. The site's own photos exist as plain files in fixed sizes, so the browser picks one
 * and the edge cache answers; only a picture uploaded in the management app goes through the image service.
 */
export function SceneImage({ src, alt = "", className = "", priority = false, sizes = "100vw", blur, widths }: { src: string; alt?: string; className?: string; priority?: boolean; sizes?: string; blur?: string; widths?: number[] }) {
  if (!src) return null;
  if (widths?.length) {
    const srcSet = stockSrcSet(src, widths);
    if (priority) preload(src, { as: "image", imageSrcSet: srcSet, imageSizes: sizes, fetchPriority: "high" });
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img className={className} src={src} srcSet={srcSet} sizes={sizes} alt={alt} decoding="async" loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} style={{ ...FILL, ...(blur ? { backgroundImage: `url(${blur})`, backgroundSize: "cover", backgroundPosition: "center" } : {}) }} />
    );
  }
  if (/^https?:\/\//.test(src)) {
    const url = new URL(src);
    if (url.origin === origin) src = url.pathname + url.search;
  }
  return <Image src={src} alt={alt} fill className={className} sizes={sizes} priority={priority} fetchPriority={priority ? "high" : undefined} quality={75} />;
}

export function Photo({ picture, sizes, priority, className = "" }: { picture: Picture; sizes?: string; priority?: boolean; className?: string }) {
  return <SceneImage src={picture.src} alt={picture.alt} sizes={sizes} priority={priority} className={className} blur={picture.blur} widths={picture.widths} />;
}

/**
 * The photo behind the hero or the closing band. A stock photo is served as a ready-made file in fixed sizes, so the
 * edge cache answers and nothing waits for the image service; the page asks for it before it reads the stylesheet,
 * and a blurred preview sits behind it from the first paint. A photo an editor uploaded goes through the image
 * service as before.
 */
export function BackdropPhoto({ picture, className, priority = false }: { picture: Picture; className: string; priority?: boolean }) {
  if (!picture.widths?.length) return <Photo picture={picture} sizes="100vw" priority={priority} className={className} />;
  const srcSet = stockSrcSet(picture.src, picture.widths);
  if (priority) preload(picture.src, { as: "image", imageSrcSet: srcSet, imageSizes: "100vw", fetchPriority: "high" });
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className={className + " backdrop-photo"} src={picture.src} srcSet={srcSet} sizes="100vw" alt={picture.alt} decoding={priority ? "sync" : "async"} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined} style={picture.blur ? { backgroundImage: `url(${picture.blur})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined} />
  );
}

/** A slow moving line of the services under the hero. The list is written twice so the loop has no seam. */
export function Ticker({ items }: { items: { label: string; href: string; slug: string }[] }) {
  if (!items.length) return null;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.href}>
          <a href={item.href} tabIndex={hidden ? -1 : undefined}>
            <i className="service-icon" aria-hidden>
              <ServiceIcon service={item.slug} size={20} />
            </i>
            {item.label}
          </a>
        </li>
      ))}
    </ul>
  );
  return (
    <nav className="ticker" aria-label="Services at a glance">
      <div className="ticker-track">
        {row(false)}
        {row(true)}
      </div>
    </nav>
  );
}

/** Large outlined words that move the other way: decoration only, hidden from screen readers. */
export function WordBand({ words }: { words: string[] }) {
  const row = () => (
    <div className="word-band-row">
      {words.map((word) => (
        <span key={word}>{word}</span>
      ))}
    </div>
  );
  return (
    <div className="word-band" aria-hidden>
      <div className="word-band-track">
        {row()}
        {row()}
      </div>
    </div>
  );
}

/** The services circling the Paertner mark: decoration for wide screens, hidden from screen readers. */
export function Orbit({ services }: { services: string[] }) {
  const inner = services.slice(0, 3);
  const outer = services.slice(3, 7);
  const ring = (items: string[], name: string) => (
    <div className={"orbit-ring orbit-ring--" + name}>
      {items.map((slug, i) => (
        <span className="orbit-item" key={slug} style={{ "--angle": (360 / items.length) * i + "deg" } as React.CSSProperties}>
          <i>
            <ServiceIcon service={slug} size={22} />
          </i>
        </span>
      ))}
    </div>
  );
  return (
    <div className="orbit" aria-hidden data-reveal>
      {ring(outer, "outer")}
      {ring(inner, "inner")}
      <span className="orbit-core">
        <img src="/identity/mark.svg" alt="" width="64" height="64" loading="lazy" />
      </span>
    </div>
  );
}

/** *Marked* words of a headline get the lime highlight. */
export function Marked({ text }: { text: string }) {
  return (
    <>
      {text.split(/\*([^*]+)\*/).map((part, i) =>
        i % 2 ? (
          <mark key={i} className="hl">
            {part}
          </mark>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Closing call to action above the footer: a headline over a photo, the quote button, email and chat. */
export function CtaSection({ site, title, body, chat = false }: { site: Site; title?: string; body?: string; chat?: boolean }) {
  return (
    <section className="cta-section" aria-labelledby="cta-title">
      <BackdropPhoto picture={stock.cta} className="cta-photo" />
      <div className="cta-scrim" aria-hidden />
      <div className="wrap cta-inner" data-reveal>
        <h2 id="cta-title">
          <Marked text={title || "Get a free quote for *your next move*"} />
        </h2>
        <p>{body || site.ctaBody}</p>
        <div className="btn-row">
          <Button href="/quote">
            Get a quote <ArrowIcon />
          </Button>
          <Button href={"mailto:" + site.email} tone="outline">
            Email {site.email}
          </Button>
          {chat && (
            <OpenChatButton className="btn btn--outline btn--lg">AI chat</OpenChatButton>
          )}
        </div>
      </div>
    </section>
  );
}

/** A slim band between sections: one line and the button. */
export function CtaBand({ title = "Not sure where to start?", body = "Tell us about your business and we will suggest a plan.", href = "/quote", label = "Get a quote" }: { title?: string; body?: string; href?: string; label?: string }) {
  return (
    <section className="cta-band wrap" data-reveal>
      <div>
        <p className="cta-band-title">{title}</p>
        <p>{body}</p>
      </div>
      <Button href={href}>
        {label} <ArrowIcon />
      </Button>
    </section>
  );
}

export function FaqList({ faqs, title = "Questions, answered", id = "faq", stack = false }: { faqs: { question: string; answer: string }[]; title?: string; id?: string; stack?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section className={stack ? "faq-section faq-section--stack" : "faq-section wrap"} aria-labelledby={id + "-title"}>
      <div className="section-head" data-reveal>
        <h2 id={id + "-title"}>{title}</h2>
      </div>
      <div className="faq-list" data-reveal>
        {faqs.map((q, i) => (
          <details key={i}>
            <summary>
              <h3>{q.question}</h3>
            </summary>
            <p>{q.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer({ site, services }: { site: Site; services: { label: string; href: string }[] }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="/" aria-label="Paertner home">
              <img src="/identity/wordmark-light.svg" alt="Paertner" width="200" height="47" loading="lazy" />
            </a>
            <p>{site.tagline} A digital marketing and web development agency in Arlington, Virginia.</p>
            <Button href="/quote" size="md">
              Get a quote <ArrowIcon />
            </Button>
          </div>
          <nav aria-label="Footer services">
            <p className="footer-heading">Services</p>
            {services.map((service) => (
              <a href={service.href} key={service.href}>
                {service.label}
              </a>
            ))}
          </nav>
          <nav aria-label="Footer company">
            <p className="footer-heading">Company</p>
            <a href="/services">All services</a>
            <a href="/areas">Areas we serve</a>
            <a href="/startups">For startups</a>
            <a href="/blog">Blog</a>
            <a href="/quote">Get a quote</a>
            <a href="/book">Contact</a>
          </nav>
          <div>
            <p className="footer-heading">Contact</p>
            <a href={"mailto:" + site.email}>{site.email}</a>
            {SOCIAL_LINKS.map((link) => (
              <a href={link.href} target="_blank" rel="noopener noreferrer" key={link.href}>
                {link.label}
              </a>
            ))}
            <p>Arlington, Virginia</p>
            <p>Working with businesses across the United States</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Paertner LLC
          </span>
          <nav aria-label="Legal">
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
          </nav>
          <a href="#top">
            Back to top <ArrowIcon direction="up" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      {items.map((i, n) => (
        <span key={n}>
          <span aria-hidden>/</span>
          {i.href ? <a href={i.href}>{i.label}</a> : <span aria-current="page">{i.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** The top of every inner page: breadcrumb, label, title, intro and the main button. */
export function PageHeader({ crumbs, label, title, intro, children }: { crumbs: { label: string; href?: string }[]; label?: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="page-hero wrap">
      <Breadcrumb items={crumbs} />
      <h1>{title}</h1>
      {intro && <p className="page-lede">{intro}</p>}
      {children && <div className="btn-row">{children}</div>}
    </section>
  );
}
