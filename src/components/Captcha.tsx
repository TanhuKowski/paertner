"use client";
import { useEffect, useRef, useState } from "react";

type State = "idle" | "working" | "done" | "failed";

async function sha256(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * "I am not a robot": ticking the box fetches a puzzle from this site and solves it in the browser (about a second).
 * The answer goes out with the form in a hidden field named `captcha`, and to `onToken` for forms that send JSON.
 * Give it a new `key` after each send: an answer is accepted once.
 */
export default function Captcha({ className = "consent", onToken }: { className?: string; onToken?: (token: string) => void }) {
  const [state, setState] = useState<State>("idle");
  const [token, setToken] = useState("");
  const run = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const report = useRef(onToken);
  report.current = onToken;

  useEffect(
    () => () => {
      run.current++;
      clearTimeout(timer.current);
    },
    [],
  );

  const clear = (next: State) => {
    run.current++;
    clearTimeout(timer.current);
    setToken("");
    report.current?.("");
    setState(next);
  };

  const solve = async () => {
    const id = ++run.current;
    setState("working");
    try {
      const r = await fetch("/api/captcha", { cache: "no-store" });
      if (!r.ok) throw new Error();
      const c = (await r.json()) as { salt: string; challenge: string; signature: string; max: number; ttl: number };
      let found = -1;
      for (let n = 0; n < c.max; n++) {
        if (id !== run.current) return;
        if ((await sha256(c.salt + n)) === c.challenge) {
          found = n;
          break;
        }
      }
      if (id !== run.current) return;
      if (found < 0) throw new Error();
      const answer = btoa(JSON.stringify({ salt: c.salt, number: found, signature: c.signature }));
      setToken(answer);
      report.current?.(answer);
      setState("done");
      // The answer expires: untick the box shortly before, so the form never sends a stale one.
      timer.current = setTimeout(() => clear("idle"), Math.max(30_000, c.ttl - 60_000));
    } catch {
      if (id === run.current) clear("failed");
    }
  };

  return (
    <label className={className + " captcha captcha--" + state}>
      <input
        type="checkbox"
        checked={state === "working" || state === "done"}
        onChange={(e) => (e.target.checked ? solve() : clear("idle"))}
        aria-describedby={state === "failed" ? "captcha-failed" : undefined}
      />
      <span>
        I am not a robot
        <span className="captcha-state" role="status">
          {state === "working" ? "Checking..." : state === "done" ? "Verified" : ""}
        </span>
        {state === "failed" && (
          <span className="captcha-state captcha-state--failed" id="captcha-failed">
            The check could not run. Please try again.
          </span>
        )}
      </span>
      <input type="hidden" name="captcha" value={token} />
    </label>
  );
}
