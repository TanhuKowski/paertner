"use client";
import ArrowIcon from "@/components/ArrowIcon";
import { useEffect, useRef, useState } from "react";
import Select from "@/components/Select";
import ServiceIcon, { serviceSlug } from "@/components/ServiceIcon";
import { Check } from "@phosphor-icons/react";
import Captcha from "@/components/Captcha";
/** Services ordered as a single project, never as part of a monthly plan. */
const PROJECT_ONLY = ["websites-web-apps", "custom-software", "business-analysis"];

export default function ContactForm({
  services,
  selected = "",
  sent = false,
  compact = false,
  submitLabel = "Send request",
  quote = false,
  plan = false,
}: {
  services: string[];
  selected?: string;
  sent?: boolean;
  /** The short version in the home hero: no company field, a shorter message box. */
  compact?: boolean;
  submitLabel?: string;
  /** The quote form: a choice between a monthly plan and a single project, the services that fit it, and an optional note. No prices. */
  quote?: boolean;
  /** Start on "A monthly plan". */
  plan?: boolean;
}) {
  const statusRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState(sent ? "success" : "");
  const [message, setMessage] = useState(
    sent
      ? "Thank you. Your request is with our team and we will reply by email, usually within one business day."
      : "",
  );
  // In a short panel the answer can land below what is on screen: bring it into view.
  useEffect(() => {
    if (message && !sent) statusRef.current?.scrollIntoView({ block: "nearest" });
  }, [message, sent]);
  const [busy, setBusy] = useState(false);
  const [kind, setKind] = useState<"plan" | "services">(plan ? "plan" : "services");
  const [picked, setPicked] = useState<string[]>(services.includes(selected) ? [selected] : []);
  // A monthly plan covers ongoing marketing only; websites, software and analysis are single projects.
  const inPlan = (s: string) => !PROJECT_ONLY.includes(serviceSlug(s));
  const offered = kind === "plan" ? services.filter(inPlan) : services;
  const choose = (value: "plan" | "services") => {
    setKind(value);
    if (value === "plan") setPicked((p) => p.filter(inPlan));
  };
  // A robot check answer is accepted once: a new box after every send.
  const [round, setRound] = useState(0);
  return (
    <form
      className={"contact-form" + (compact ? " contact-form--compact" : "")}
      action="/api/inquiry"
      method="post"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        setBusy(true);
        setStatus("");
        const form = e.currentTarget;
        if (!new FormData(form).get("captcha")) {
          setStatus("error");
          setMessage("Please tick \"I am not a robot\" and wait for the check to finish.");
          setBusy(false);
          return;
        }
        try {
          const data = new FormData(form);
          if (quote) {
            // What was chosen travels in the two fields the inquiry already has: the service line and the message.
            const asked = (kind === "plan" ? "Monthly plan" : "Single project") + (picked.length ? ": " + picked.join(", ") : "");
            const note = String(data.get("message") ?? "").trim();
            data.set("service", asked.slice(0, 150));
            data.set("message", "Quote request. " + asked + "." + (note ? "\n\n" + note : ""));
          }
          const r = await fetch("/api/inquiry", {
            method: "POST",
            body: data,
            headers: { Accept: "application/json" },
          });
          const result = await r.json();
          if (!r.ok)
            throw new Error(
              result.error ||
                "We could not save your inquiry. Please try again.",
            );
          setStatus("success");
          setMessage("Thank you. Your request is with our team and we will reply by email, usually within one business day.");
          form.reset();
          setPicked([]);
        } catch (err) {
          setStatus("error");
          setMessage(err instanceof Error ? err.message : "Please try again.");
        } finally {
          setRound((n) => n + 1);
          setBusy(false);
        }
      }}
    >
      {quote && (
        <>
          <div className="quote-kind">
            <div role="radiogroup" aria-label="What are you looking for?">
              {(
                [
                  ["plan", "Monthly plan"],
                  ["services", "Single project"],
                ] as const
              ).map(([value, title]) => (
                <button key={value} type="button" role="radio" aria-checked={kind === value} className={kind === value ? "is-on" : ""} onClick={() => choose(value)}>
                  {title}
                </button>
              ))}
            </div>
            <p>{kind === "plan" ? "Ongoing marketing work, every month." : "One project or task, done once."}</p>
          </div>
          <fieldset className="quote-chips quote-chips--pick">
            <legend>{kind === "plan" ? "What should the plan cover?" : "What do you need done?"}</legend>
            <div>
              {offered.map((s) => {
                const on = picked.includes(s);
                return (
                  <button key={s} type="button" aria-pressed={on} className={on ? "is-on" : ""} onClick={() => setPicked(on ? picked.filter((x) => x !== s) : [...picked, s])}>
                    {on ? <Check size={15} weight="bold" aria-hidden /> : <ServiceIcon service={s} size={16} />}
                    {s}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </>
      )}
      <div className="form-row">
        <label>
          Your name *
          <input
            name="name"
            required
            autoComplete="name"
            maxLength={100}
            placeholder="Alex Morgan"
          />
        </label>
        <label>
          Work email *
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            maxLength={200}
            placeholder="alex@company.com"
          />
        </label>
      </div>
      {!compact && (
        <label>
          Company
          <input
            name="company"
            autoComplete="organization"
            maxLength={150}
            placeholder="Your company or project"
          />
        </label>
      )}
      {!quote && <label>
        What do you need?
        <Select
          name="service"
          label="What do you need?"
          defaultValue={services.includes(selected) ? selected : ""}
          placeholder="Not sure yet"
          options={[{ value: "", label: "Not sure yet" }, ...services.map((s) => ({ value: s, label: s, icon: <ServiceIcon service={s} size={20} /> }))]}
        />
      </label>}
      <label>
        {quote ? "Anything else we should know?" : "About your project *"}
        <textarea
          name="message"
          required={!quote}
          minLength={quote ? undefined : 20}
          maxLength={4800}
          rows={quote ? 2 : compact ? 3 : 5}
          placeholder={quote ? "Optional: your goals, your website, your timing." : "What you want to achieve, and where you are today."}
        />
      </label>
      <div className="honeypot" aria-hidden>
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="consent">
        <input type="checkbox" name="consent" value="yes" required />
        <span>
          I agree that Paertner may use these details to respond to my inquiry.
          Read the <a href="/privacy">privacy notice</a>.
        </span>
      </label>
      <Captcha key={round} />
      <button type="submit" className="form-submit" disabled={busy}>
        <span>{busy ? "Sending..." : submitLabel}</span>
        <span aria-hidden><ArrowIcon /></span>
      </button>
      <p className="form-note">Free and without obligation. We reply by email.</p>
      {message && (
        <div
          ref={statusRef}
          className={"form-status " + status}
          role={status === "error" ? "alert" : "status"}
        >
          {message}
        </div>
      )}
    </form>
  );
}
