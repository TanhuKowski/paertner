import { CheckCircle, EnvelopeSimple } from "@phosphor-icons/react/dist/ssr";
import ArrowIcon from "@/components/ArrowIcon";
import ContactForm from "@/components/ContactForm";
import JsonLd from "@/components/JsonLd";
import { OpenChatButton } from "@/components/chat/OpenChatButton";
import { Button, CtaBand, CtaSection, FaqList, LinkArrow, Marked, Photo, Orbit, Ticker, WordBand } from "@/components/ui";
import ServiceIcon from "@/components/ServiceIcon";
import { getPosts, getServices, getSite } from "@/lib/cms";
import { chatConfigured } from "@/lib/chat/config";
import { faqLd, meta, plain, webPageLd } from "@/lib/seo";
import { picture, postPicture, servicePicture, stock } from "@/lib/stock";

const TITLE = "Digital marketing and web development agency";
const DESCRIPTION = "Paertner is a digital marketing and web development agency in Arlington, Virginia. SEO, social media, paid ads, content, websites and web apps from one team. Get a free quote.";
export const generateMetadata = () => meta(TITLE, DESCRIPTION);

const FACTS = ["Free 30 minute call", "Price agreed before work starts", "One team for marketing and web"];

export default async function Home() {
  const [site, services, posts] = await Promise.all([getSite(), getServices(), getPosts()]);
  const chat = chatConfigured();
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <Photo picture={picture(site.heroPoster, stock.hero)} sizes="100vw" priority className="hero-photo" />
        <div className="hero-scrim" aria-hidden />
        <span className="glow glow--a" aria-hidden />
        <span className="glow glow--b" aria-hidden />
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 id="hero-title">
              <Marked text={site.heroTitle} />
            </h1>
            <p className="hero-lede">{site.heroDescription}</p>
            <div className="btn-row" data-quote-cta>
              <Button href="/quote">
                Get a quote <ArrowIcon />
              </Button>
              <Button href={"mailto:" + site.email} tone="outline">
                <EnvelopeSimple size={20} aria-hidden /> Email {site.email}
              </Button>
            </div>
            <ul className="chips" aria-label="Good to know">
              {FACTS.map((fact) => (
                <li key={fact}>
                  <CheckCircle size={18} weight="fill" aria-hidden /> {fact}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-card card" id="request" data-quote-cta>
            <h2>Request a free quote</h2>
            <p>Tell us what you need. Our team replies by email.</p>
            <ContactForm services={services.map((s) => s.title)} compact submitLabel="Request a quote" />
            <a className="hero-card-alt" href="/quote">
              Or choose a package and book a call <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <Ticker items={services.map((s) => ({ label: s.title, href: "/services/" + s.slug, slug: s.slug }))} />

      <section className="intro wrap">
        <div className="intro-photos" data-reveal>
          {stock.intro.map((photo, i) => (
            <div key={photo.src} className={"intro-photo intro-photo--" + (i + 1)}>
              <Photo picture={photo} sizes="(max-width: 900px) 50vw, 26vw" />
            </div>
          ))}
        </div>
        <div className="intro-copy" data-reveal>
          <h2>{site.introTitle}</h2>
          <p>{site.introBody}</p>
          <Button href="/services" tone="outline">
            See our services <ArrowIcon />
          </Button>
        </div>
      </section>

      <section id="services" className="section wrap" aria-labelledby="services-title">
        <div className="section-head" data-reveal>
          <h2 id="services-title">Digital marketing and web services</h2>
          <p>Choose a single service or bring the whole picture together. Every plan starts with a free call.</p>
        </div>
        <div className="service-grid" data-reveal="stagger">
          {services.map((s) => (
            <a className="service-card card" key={s.slug} href={"/services/" + s.slug}>
              <span className="service-card-photo">
                <Photo picture={servicePicture(s)} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 25vw" />
                <i className="service-badge" aria-hidden>
                  <ServiceIcon service={s.slug} size={22} />
                </i>
              </span>
              <span className="service-card-body">
                <h3>{s.title}</h3>
                <span>{s.intro}</span>
                <span className="service-card-go" aria-hidden>
                  <ArrowIcon />
                </span>
              </span>
            </a>
          ))}
          <a className="service-card service-card--all card" href="/quote">
            <span className="service-card-body">
              <h3>Not sure what you need?</h3>
              <span>See the packages, get an estimate and pick a time to talk.</span>
              <span className="btn btn--main btn--md">
                Get a quote <ArrowIcon />
              </span>
            </span>
          </a>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="method-title">
        <div className="section-head" data-reveal>
          <h2 id="method-title">{site.methodTitle}</h2>
        </div>
        <ol className="steps" data-reveal="stagger">
          {site.methodSteps.map((step, i) => (
            <li className="card" key={step.title}>
              <span className="step-number">{i + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand />

      <section className="section wrap" aria-labelledby="why-title">
        <div className="why-top">
          <div className="section-head" data-reveal>
            <h2 id="why-title">A partner, not a vendor</h2>
            <p>{site.studioBody}</p>
          </div>
          <Orbit services={services.map((s) => s.slug)} />
        </div>
        <div className="why-grid" data-reveal="stagger">
          {site.principles.map((v) => (
            <article className="card" key={v.title}>
              <CheckCircle size={28} weight="fill" aria-hidden />
              <h3>{v.title}</h3>
              <p>{v.body}</p>
            </article>
          ))}
        </div>
        <LinkArrow href="/studio">About the studio</LinkArrow>
      </section>

      {posts.length > 0 && (
        <section className="section wrap" aria-labelledby="posts-title">
          <div className="section-head section-head--row" data-reveal>
            <div>
              <h2 id="posts-title">Ideas and insights</h2>
            </div>
            <LinkArrow href="/blog">All articles</LinkArrow>
          </div>
          <div className="post-grid" data-reveal="stagger">
            {posts.slice(0, 3).map((post) => (
              <a className="post-card card" key={post.id} href={"/blog/" + post.slug}>
                <span className="post-card-photo">
                  <Photo picture={postPicture(post)} sizes="(max-width: 760px) 100vw, 33vw" />
                </span>
                <span className="post-card-body">
                  <h3>{post.title}</h3>
                  <span>{post.excerpt}</span>
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      <WordBand words={["Strategy", "Design", "Content", "Development", "Growth"]} />

      <FaqList faqs={site.faqs} title="Before we begin" />
      {chat && (
        <p className="faq-more wrap">
          Have another question? <OpenChatButton className="link-button">Ask the Paertner assistant</OpenChatButton>
        </p>
      )}
      <CtaSection site={site} title={site.ctaTitle} chat={chat} />
      <JsonLd nodes={[webPageLd("/", plain(site.heroTitle), DESCRIPTION), ...(site.faqs.length ? [faqLd(site.faqs)] : [])]} />
    </main>
  );
}
