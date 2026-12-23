import { ArrowsClockwise, Article, Buildings, ChartLineUp, Compass, Handshake, Lightbulb, MapPinLine, PencilRuler, RocketLaunch, Star, Storefront, Wrench } from "@phosphor-icons/react/dist/ssr";
import ArrowIcon from "@/components/ArrowIcon";
import ServiceIcon from "@/components/ServiceIcon";
import { BackdropPhoto, Breadcrumb, Photo } from "@/components/ui";
import type { Picture } from "@/lib/stock";

/** A page opening over a photo: the words on the left, floating cards on the right. Always dark, like the closing band. */
export function SceneHero({ picture, crumbs, eyebrow, title, intro, facts = [], children, aside }: { picture: Picture; crumbs: { label: string; href?: string }[]; eyebrow: string; title: string; intro: string; facts?: string[]; children?: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section className="scene-hero">
      <BackdropPhoto picture={picture} className="scene-photo" priority />
      <div className="scene-scrim" aria-hidden />
      <div className="scene-glow" aria-hidden />
      <div className="wrap scene-grid">
        <div className="scene-copy">
          <Breadcrumb items={crumbs} />
          <p className="scene-eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          <p className="scene-lede">{intro}</p>
          {children && <div className="btn-row">{children}</div>}
          {facts.length > 0 && (
            <ul className="chips">
              {facts.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </div>
        {aside && <div className="scene-aside">{aside}</div>}
      </div>
    </section>
  );
}

/** A card that drifts gently beside the hero. */
export function FloatCard({ title, tilt = "a", children }: { title: string; tilt?: "a" | "b"; children: React.ReactNode }) {
  return (
    <div className={"float-card float-card--" + tilt}>
      <p className="float-card-title">{title}</p>
      {children}
    </div>
  );
}

/** A line of labels that moves sideways without end. Decoration: the same words are in the page as text. */
export function Marquee({ items, reverse = false }: { items: string[]; reverse?: boolean }) {
  const filled = Array.from({ length: Math.max(1, Math.ceil(14 / items.length)) }, () => items).flat();
  const row = (n: number) => (
    <ul>
      {filled.map((item, i) => (
        <li key={n + "-" + i}>{item}</li>
      ))}
    </ul>
  );
  return (
    <div className={"marquee" + (reverse ? " marquee--reverse" : "")} aria-hidden>
      <div className="marquee-track">
        {row(0)}
        {row(1)}
      </div>
    </div>
  );
}

/** A photo that stays in place on one side while the words scroll past on the other. */
export function SplitStory({ picture, badge, flip = false, children }: { picture: Picture; badge?: React.ReactNode; flip?: boolean; children: React.ReactNode }) {
  return (
    <section className={"section wrap split-story" + (flip ? " split-story--flip" : "")}>
      <div className="split-photo" data-reveal={flip ? "right" : "left"}>
        <div className="split-photo-frame">
          <Photo picture={picture} sizes="(max-width: 900px) 100vw, 46vw" />
        </div>
        {badge && <div className="split-badge">{badge}</div>}
      </div>
      <div className="split-copy" data-reveal={flip ? "left" : "right"}>
        {children}
      </div>
    </section>
  );
}

const ROUTE_ICONS = {
  process: [Compass, PencilRuler, RocketLaunch, ChartLineUp, ArrowsClockwise, Handshake],
  audience: [RocketLaunch, Buildings, Storefront, Handshake],
  focus: [MapPinLine, Star, Article, Wrench, ChartLineUp, Lightbulb],
  stages: [Lightbulb, RocketLaunch, Handshake, ChartLineUp],
};

/** Stops along a line: each card sits on its own side of the line, marked by an icon instead of a number. */
export function Route({ items, icons = "process" }: { items: { title: string; body: string }[]; icons?: keyof typeof ROUTE_ICONS }) {
  const set = ROUTE_ICONS[icons];
  return (
    <ol className="route" data-reveal="stagger">
      {items.map((item, i) => {
        const Icon = set[i % set.length];
        return (
          <li key={item.title}>
            <span className="route-stop" aria-hidden>
              <Icon size={26} weight="duotone" />
            </span>
            <div className="route-card card">
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** Cards with a photo in a row that is pulled sideways: swipe, scroll or use the keyboard. */
export function Rail({ label, items }: { label: string; items: { href: string; title: string; text: string; picture?: Picture; icon?: string }[] }) {
  return (
    <ul className="rail" aria-label={label} tabIndex={0} data-reveal="right">
      {items.map((item) => (
        <li key={item.href}>
          <a className="rail-card card" href={item.href}>
            {item.picture && (
              <span className="rail-photo">
                <Photo picture={item.picture} sizes="320px" />
              </span>
            )}
            <span className="rail-body">
              {item.icon && (
                <i className="service-icon" aria-hidden>
                  <ServiceIcon service={item.icon} size={20} />
                </i>
              )}
              <strong>{item.title}</strong>
              <span>{item.text}</span>
              <span className="rail-go" aria-hidden>
                <ArrowIcon />
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** A button that opens the quote panel on the right. Without scripts it is a plain link to the quote page. */
export function QuoteButton({ children = "Request a quote", service, tone = "main", size = "lg" }: { children?: React.ReactNode; service?: string; tone?: "main" | "outline"; size?: "md" | "lg" }) {
  return (
    <a className={`btn btn--${tone} btn--${size}`} href="/quote#quote-form" data-service={service}>
      {children} <ArrowIcon />
    </a>
  );
}

/** An example plan, set apart as a quote-like panel that slides in from the left. */
export function PlanPanel({ title = "What this can look like", children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="plan-panel" data-reveal="left">
      <strong>{title}</strong>
      <p>{children}</p>
    </div>
  );
}
