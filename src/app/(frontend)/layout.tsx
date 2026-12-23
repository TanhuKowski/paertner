import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import "./chat.css";
import Header from "@/components/Header";
import { Footer } from "@/components/ui";
import Motion from "@/components/Motion";
import MobileQuoteBar from "@/components/MobileQuoteBar";
import QuoteDrawer from "@/components/QuoteDrawer";
import ChatWidget from "@/components/chat/ChatWidget";
import JsonLd from "@/components/JsonLd";
import Analytics from "@/components/Analytics";
import { getSite, getServices } from "@/lib/cms";
import { chatConfigured } from "@/lib/chat/config";
import { organizationLd, origin, websiteLd } from "@/lib/seo";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Paertner | Digital marketing and web development agency", template: "%s | Paertner" },
  description: "Paertner is a digital marketing and web development agency in Arlington, Virginia: SEO, social media, paid ads, content, websites and web apps from one team.",
  applicationName: "Paertner",
  icons: { icon: "/identity/favicon.svg", apple: "/identity/apple-touch-icon.png" },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark light" };

/** The Studio page is gone; Contact takes its place in the menu, whatever the saved menu says. */
function mainNav(nav: { label: string; href: string }[]) {
  return [...nav.filter((n) => n.href !== "/studio" && n.href !== "/book"), { label: "Areas we serve", href: "/areas" }, { label: "Contact", href: "/book" }];
}

export default async function Layout({ children }: { children: React.ReactNode }) {
  const [site, services] = await Promise.all([getSite(), getServices()]);
  const serviceLinks = services.map(({ slug, title }) => ({ href: "/services/" + slug, label: title }));
  const chat = chatConfigured();
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* The visitor's saved choice is applied before the first paint, so a light page never flashes dark. */}
        <script dangerouslySetInnerHTML={{ __html: 'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch(e){}' }} />
      </head>
      {/* Browser extensions may add body attributes before React hydrates. */}
      <body id="top" suppressHydrationWarning>
        <div className="scroll-progress" aria-hidden />
        <Header nav={mainNav(site.nav)} services={serviceLinks} />
        <noscript>
          <nav className="nojs-nav wrap" aria-label="Site navigation">
            {mainNav(site.nav).map((n) => (
              <a href={n.href} key={n.href}>
                {n.label}
              </a>
            ))}
            <a href="/quote">Get a quote</a>
          </nav>
        </noscript>
        {children}
        <Footer site={site} services={serviceLinks} />
        <MobileQuoteBar email={site.email} chat={chat} />
        <QuoteDrawer services={services.map((s) => s.title)} />
        {chat && <ChatWidget email={site.email} services={services.map((s) => s.title)} />}
        <Motion />
        <JsonLd nodes={[organizationLd(site, services), websiteLd()]} />
        <Analytics />
      </body>
    </html>
  );
}
