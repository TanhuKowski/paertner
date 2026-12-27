"use client";
import ArrowIcon from "@/components/ArrowIcon";
import { useEffect, useRef, useState } from "react";
import Select from "@/components/Select";
import ServiceIcon from "@/components/ServiceIcon";
import Captcha from "@/components/Captcha";
export default function ContactForm({
  services,
  selected = "",
  sent = false,
  compact = false,
  submitLabel = "Send request",
}: {
  services: string[];
  selected?: string;
  sent?: boolean;
  /** The short version in the home hero: no company field, a shorter message box. */
  compact?: boolean;
  submitLabel?: string;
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
          const r = await fetch("/api/inquiry", {
            method: "POST",
            body: new FormData(form),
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
        } catch (err) {
          setStatus("error");
          setMessage(err instanceof Error ? err.message : "Please try again.");
        } finally {
          setRound((n) => n + 1);
          setBusy(false);
        }
      }}
    >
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
      <label>
        What do you need?
        <Select
          name="service"
          label="What do you need?"
          defaultValue={services.includes(selected) ? selected : ""}
          placeholder="Not sure yet"
          options={[{ value: "", label: "Not sure yet" }, ...services.map((s) => ({ value: s, label: s, icon: <ServiceIcon service={s} size={20} /> }))]}
        />
      </label>
      <label>
        About your project *
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={5000}
          rows={compact ? 3 : 5}
          placeholder="What you want to achieve, and where you are today."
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
