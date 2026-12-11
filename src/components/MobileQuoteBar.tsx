"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChatCircleDots, EnvelopeSimple } from "@phosphor-icons/react";
import ArrowIcon from "@/components/ArrowIcon";

// Pages that already are the form.
const EXCLUDED = /^\/(quote|book)(\/|$)/;

/**
 * "Get a quote" pinned to the bottom of the screen on phones, with Email and Chat beside it. It steps aside while a
 * quote call to action marked data-quote-cta is on screen, and on the form pages.
 */
export default function MobileQuoteBar({ email, chat }: { email: string; chat: boolean }) {
  const pathname = usePathname();
  const excluded = EXCLUDED.test(pathname);
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (excluded) return;
    const visible = new Set<Element>();
    const update = () => setShow(visible.size === 0 && window.scrollY > 240);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
      update();
    });
    document.querySelectorAll("[data-quote-cta]").forEach((el) => observer.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [excluded, pathname]);
  if (excluded) return null;
  return (
    <>
      <div className="quote-bar-space" aria-hidden />
      <div className="quote-bar" data-show={show || undefined} inert={!show} aria-hidden={!show}>
        <a href="/quote" className="btn btn--main btn--lg">
          Get a quote <ArrowIcon />
        </a>
        <a href={"mailto:" + email} className="btn btn--outline btn--icon" aria-label={"Email " + email}>
          <EnvelopeSimple size={22} aria-hidden />
        </a>
        {chat && (
          <button type="button" className="btn btn--outline btn--icon" aria-label="Chat with us" onClick={() => window.dispatchEvent(new Event("paertner:open-chat"))}>
            <ChatCircleDots size={22} aria-hidden />
          </button>
        )}
      </div>
    </>
  );
}
