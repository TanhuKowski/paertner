"use client";
import { ArrowLeft, ChatCircleDots, PaperPlaneRight, X } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import Captcha from "@/components/Captcha";
import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

type Message = { id: string; role: "user" | "assistant"; content: string; notice?: boolean };

const STORE = "paertner-chat";
const GREETING = "Hi, I am the Paertner assistant. Ask me about our services, packages and prices, or how we work.";
const SUGGESTIONS = ["What services do you offer?", "How much does a website cost?", "How does the first call work?"];
const OFFLINE = "The assistant could not be reached. Please try again, use the quote form, or email us.";
const THANKS = "Thank you. Your message is with our team and we will reply by email.";

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

function load(): Message[] {
  if (typeof window === "undefined") return [];
  try {
    const saved: unknown = JSON.parse(window.sessionStorage.getItem(STORE) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((m): m is Message => Boolean(m) && (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.length > 0)
      .map((m) => ({ id: typeof m.id === "string" ? m.id : newId(), role: m.role, content: m.content.slice(0, 6000), notice: m.notice === true || undefined }))
      .slice(-60);
  } catch {
    return [];
  }
}

/** What goes to the server: no notices, the newest messages first to fit, inside the endpoint's limits. */
function forServer(list: Message[]) {
  const out: { role: Message["role"]; content: string }[] = [];
  let size = 0;
  for (let i = list.length - 1; i >= 0 && out.length < 24; i--) {
    const m = list[i];
    if (m.notice || !m.content.trim()) continue;
    const content = m.content.trim().slice(0, 2000);
    size += content.length * 3 + 40;
    if (size > 18_000 && out.length) break;
    out.unshift({ role: m.role, content });
  }
  return out;
}

const safeHref = (url: string) => (/^\/(?!\/)/.test(url) || /^https:\/\/paertner\.com(?:[/?#]|$)/.test(url) ? url : null);

/** Bold and links inside one line. A link to anywhere but this site is shown as its text only. */
function inline(text: string, key: string): ReactNode[] {
  const out: ReactNode[] = [];
  const pattern = /\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const k = `${key}-${match.index}`;
    if (match[1] !== undefined) out.push(<strong key={k}>{match[1]}</strong>);
    else {
      const href = safeHref(match[3]);
      out.push(
        href ? (
          <a key={k} href={href}>
            {match[2]}
          </a>
        ) : (
          match[2]
        ),
      );
    }
    last = pattern.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

/** A small renderer for the assistant's text: paragraphs, "- " lists, bold and site links. Never raw HTML. */
function RichText({ text }: { text: string }) {
  const blocks: ReactNode[] = [];
  let para: string[] = [];
  let items: string[] = [];
  const flush = () => {
    const key = `b${blocks.length}`;
    if (para.length)
      blocks.push(
        <p key={key}>
          {para.map((line, i) => (
            <span key={i}>
              {i > 0 && <br />}
              {inline(line, `${key}-${i}`)}
            </span>
          ))}
        </p>,
      );
    if (items.length)
      blocks.push(
        <ul key={key}>
          {items.map((item, i) => (
            <li key={i}>{inline(item, `${key}-${i}`)}</li>
          ))}
        </ul>,
      );
    para = [];
    items = [];
  };
  for (const raw of text.split("\n")) {
    const line = raw.trim();
    const bullet = /^[-*•]\s+(.*)$/.exec(line);
    if (!line) flush();
    else if (bullet) {
      if (para.length) flush();
      items.push(bullet[1]);
    } else {
      if (items.length) flush();
      para.push(line.replace(/^#{1,6}\s+/, ""));
    }
  }
  flush();
  return <>{blocks}</>;
}

export default function ChatWidget({ email }: { email: string; services: string[] }) {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"chat" | "details">("chat");
  const [messages, setMessages] = useState<Message[]>(load);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const [sending, setSending] = useState(false);
  const [round, setRound] = useState(0);
  const [formNote, setFormNote] = useState<{ kind: "sent" | "error"; text: string } | null>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const pathname = usePathname();
  const [overForm, setOverForm] = useState(false);

  // On phones the round button floats over the page. While a contact form is on screen it steps aside, so it never
  // covers a field or the form's own button.
  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) entry.isIntersecting ? visible.add(entry.target) : visible.delete(entry.target);
      setOverForm(visible.size > 0);
    });
    document.querySelectorAll("form.contact-form").forEach((el) => observer.observe(el));
    return () => {
      observer.disconnect();
      setOverForm(false);
    };
  }, [pathname]);

  const close = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => launcher.current?.focus());
  }, []);

  useEffect(() => {
    const show = () => {
      setView("chat");
      setOpen(true);
    };
    window.addEventListener("paertner:open-chat", show);
    return () => {
      window.removeEventListener("paertner:open-chat", show);
      request.current?.abort();
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, close]);

  useEffect(() => {
    if (open && view === "chat") field.current?.focus();
  }, [open, view]);

  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORE, JSON.stringify(messages.filter((m) => m.content)));
    } catch {
      // Private browsing without storage: the chat still works for this page.
    }
    const el = list.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open, view]);

  useEffect(() => {
    const el = field.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input, open, view]);

  async function send(text: string) {
    const question = text.trim().slice(0, 2000);
    if (!question || streaming) return;
    const history: Message[] = [...messages, { id: newId(), role: "user", content: question }];
    const answerId = newId();
    setMessages([...history, { id: answerId, role: "assistant", content: "" }]);
    setInput("");
    setStreaming(true);
    const controller = new AbortController();
    request.current = controller;
    let answer = "";
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: forServer(history) }),
        signal: controller.signal,
      });
      if (!res.ok || !res.body) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(body?.error || OFFLINE);
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        const soFar = answer;
        setMessages((now) => now.map((m) => (m.id === answerId ? { ...m, content: soFar } : m)));
      }
      if (!answer.trim()) throw new Error(OFFLINE);
    } catch (e) {
      if (controller.signal.aborted) return;
      const notice: Message = { id: newId(), role: "assistant", notice: true, content: e instanceof Error && !(e instanceof TypeError) && e.message ? e.message : OFFLINE };
      setMessages((now) => [...now.filter((m) => m.id !== answerId || m.content.trim()), notice]);
    } finally {
      if (request.current === controller) request.current = null;
      setStreaming(false);
    }
  }

  async function sendDetails(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const details = new FormData(e.currentTarget);
    if (!details.get("captcha")) {
      setFormNote({ kind: "error", text: "Please tick \"I am not a robot\" and wait for the check to finish." });
      return;
    }
    setSending(true);
    setFormNote(null);
    try {
      const res = await fetch("/api/inquiry", { method: "POST", body: details, headers: { Accept: "application/json" } });
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      if (res.status !== 201) throw new Error(body?.error || "We could not send your details. Please try again shortly.");
      setFormNote({ kind: "sent", text: THANKS });
    } catch (err) {
      setFormNote({ kind: "error", text: err instanceof Error && !(err instanceof TypeError) ? err.message : "We could not send your details. Please check your connection and try again." });
    } finally {
      setRound((n) => n + 1);
      setSending(false);
    }
  }

  /** Back to the first screen: the greeting and the suggested questions. The conversation so far is cleared. */
  function startOver() {
    request.current?.abort();
    request.current = null;
    setStreaming(false);
    setMessages([]);
    setInput("");
    requestAnimationFrame(() => field.current?.focus());
  }

  const lastQuestion = [...messages].reverse().find((m) => m.role === "user")?.content || "";
  const waiting = streaming && !messages[messages.length - 1]?.content;

  return (
    <div className="chat-root">
      <button ref={launcher} type="button" className="chat-launcher" data-over-form={overForm || undefined} hidden={open} aria-haspopup="dialog" aria-expanded={open} aria-label="AI chat" onClick={() => setOpen(true)}>
        <ChatCircleDots size={24} weight="fill" aria-hidden="true" />
        <span className="chat-launcher-label">AI chat</span>
      </button>

      {open && (
        <section className="chat-panel" role="dialog" aria-label="AI chat">
          <header className="chat-header">
            {view === "chat" && messages.length > 0 && (
              <button type="button" className="chat-icon-button" aria-label="Back to the start of the chat" title="Back to start" onClick={startOver}>
                <ArrowLeft size={20} weight="bold" aria-hidden="true" />
              </button>
            )}
            <div className="chat-header-text">
              <h2 className="chat-title">AI chat</h2>
              <p className="chat-disclaimer">Answers are written by AI. Please do not share sensitive details.</p>
            </div>
            <button type="button" className="chat-icon-button" aria-label="Close chat" onClick={close}>
              <X size={20} weight="bold" aria-hidden="true" />
            </button>
          </header>

          {view === "chat" ? (
            <>
              <div className="chat-messages" ref={list} aria-live="polite" aria-busy={streaming}>
                <div className="chat-bubble chat-bubble-assistant">
                  <p>{GREETING}</p>
                </div>
                {messages.length === 0 && (
                  <div className="chat-chips">
                    {SUGGESTIONS.map((s) => (
                      <button key={s} type="button" className="chat-chip" onClick={() => send(s)}>
                        {s}
                      </button>
                    ))}
                  </div>
                )}
                {messages.map((m) =>
                  m.role === "user" ? (
                    <div key={m.id} className="chat-bubble chat-bubble-user">
                      {m.content}
                    </div>
                  ) : m.notice ? (
                    <div key={m.id} className="chat-bubble chat-bubble-assistant chat-notice">
                      <p>{m.content}</p>
                      <p>
                        <a href={`mailto:${email}`}>{email}</a>
                      </p>
                    </div>
                  ) : m.content ? (
                    <div key={m.id} className="chat-bubble chat-bubble-assistant">
                      <RichText text={m.content} />
                    </div>
                  ) : null,
                )}
                {waiting && (
                  <div className="chat-bubble chat-bubble-assistant chat-typing" role="status" aria-label="The assistant is writing">
                    <span />
                    <span />
                    <span />
                  </div>
                )}
              </div>

              <form
                className="chat-composer"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(input);
                }}
              >
                <textarea
                  ref={field}
                  className="chat-input"
                  rows={1}
                  maxLength={2000}
                  value={input}
                  placeholder="Ask a question"
                  aria-label="Your message"
                  disabled={streaming}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                      e.preventDefault();
                      send(input);
                    }
                  }}
                />
                <button type="submit" className="chat-send" aria-label="Send message" disabled={streaming || !input.trim()}>
                  <PaperPlaneRight size={20} weight="fill" aria-hidden="true" />
                </button>
              </form>
              <div className="chat-actions">
                <a className="chat-action" href="/quote">
                  Get a quote
                </a>
                <button
                  type="button"
                  className="chat-action"
                  onClick={() => {
                    setFormNote(null);
                    setView("details");
                  }}
                >
                  Leave your details
                </button>
              </div>
            </>
          ) : (
            <div className="chat-details">
              <button type="button" className="chat-back" onClick={() => setView("chat")}>
                <ArrowLeft size={18} weight="bold" aria-hidden="true" />
                Back to chat
              </button>
              {formNote?.kind === "sent" ? (
                <p className="chat-form-note" role="status">
                  {formNote.text}
                </p>
              ) : (
                <form className="chat-form" onSubmit={sendDetails}>
                  <p className="chat-form-lead">Leave your details and our team will reply by email.</p>
                  <label className="chat-label">
                    Your name
                    <input className="chat-field" name="name" required minLength={2} maxLength={100} autoComplete="name" autoFocus />
                  </label>
                  <label className="chat-label">
                    Email
                    <input className="chat-field" name="email" type="email" required maxLength={200} autoComplete="email" />
                  </label>
                  <label className="chat-label">
                    Company (optional)
                    <input className="chat-field" name="company" maxLength={150} autoComplete="organization" />
                  </label>
                  <label className="chat-label">
                    How can we help?
                    <textarea className="chat-field chat-field-area" name="message" required minLength={20} maxLength={5000} rows={4} defaultValue={lastQuestion} />
                    <span className="chat-hint">At least 20 characters.</span>
                  </label>
                  <input type="hidden" name="service" value="" />
                  <div className="chat-trap" aria-hidden="true">
                    <label>
                      Website
                      <input name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
                    </label>
                  </div>
                  <label className="chat-consent">
                    <input type="checkbox" name="consent" value="yes" required />
                    <span>
                      I agree that Paertner may use these details to reply to me, as described in the <a href="/privacy">privacy notice</a>.
                    </span>
                  </label>
                  <Captcha key={round} className="chat-consent" />
                  {formNote?.kind === "error" && (
                    <p className="chat-form-error" role="alert">
                      {formNote.text}
                    </p>
                  )}
                  <button type="submit" className="chat-submit" disabled={sending}>
                    {sending ? "Sending" : "Send details"}
                  </button>
                </form>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
