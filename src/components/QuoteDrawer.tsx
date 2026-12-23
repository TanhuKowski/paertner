"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { X } from "@phosphor-icons/react";
import ArrowIcon from "@/components/ArrowIcon";
import ContactForm from "@/components/ContactForm";

// The home page and the form pages already show a form.
const EXCLUDED = /^\/($|quote(\/|$)|book(\/|$))/;

/**
 * The quote form as a panel that slides in from the right. A tab on the right edge opens it, and so does any
 * link that ends in #quote-form; data-service on the link chooses the service.
 */
export default function QuoteDrawer({ services }: { services: string[] }) {
  const pathname = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState("");
  const excluded = EXCLUDED.test(pathname);
  useEffect(() => {
    if (excluded) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.<HTMLElement>('a[href$="#quote-form"], [data-quote-open]');
      if (!link || !dialog.current) return;
      e.preventDefault();
      setSelected(link.dataset.service || "");
      dialog.current.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [excluded]);
  if (excluded) return null;
  return (
    <>
      <button type="button" className="quote-tab" data-quote-open aria-haspopup="dialog">
        <span>Request a quote</span>
        <ArrowIcon size={16} />
      </button>
      <dialog
        ref={dialog}
        className="quote-drawer"
        aria-labelledby="quote-drawer-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="quote-drawer-inner">
          <div className="quote-drawer-top">
            <h2 id="quote-drawer-title">Request a free quote</h2>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()}>
              <X size={22} />
            </button>
          </div>
          <p>Tell us what you need in a few lines. We reply by email, usually within one business day.</p>
          <ContactForm key={selected} services={services} selected={selected} compact submitLabel="Request a quote" />
          <a className="hero-card-alt" href="/quote">
            Or choose a package and see an estimate <ArrowIcon />
          </a>
        </div>
      </dialog>
    </>
  );
}
