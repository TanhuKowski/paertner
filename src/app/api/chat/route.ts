import { NextResponse } from "next/server";
import { z } from "zod";
import { CHAT_UNAVAILABLE, chatConfigured, chatEnv } from "@/lib/chat/config";
import { getSystemPrompt } from "@/lib/chat/prompt";

export const dynamic = "force-dynamic";

const MAX_BYTES = 20_000;
const MAX_MESSAGES = 24;
const FIRST_TEXT_MS = 30_000;
const WHOLE_REPLY_MS = 90_000;

const schema = z.object({
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().trim().min(1).max(2000) }))
    .min(1)
    .max(200),
});

/** Requests per address in the last hour (a second guard next to Cloudflare's rate limit). */
const recent = new Map<string, number[]>();
function tooMany(ip: string) {
  const now = Date.now();
  const list = (recent.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= 30) return true;
  list.push(now);
  recent.set(ip, list);
  if (recent.size > 5000) recent.clear();
  return false;
}

/** Reads the upstream server-sent events and yields only the answer text (never `reasoning_content`). */
async function* answerText(body: ReadableStream<Uint8Array>) {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) return;
      buffer += decoder.decode(value, { stream: true });
      let end: number;
      while ((end = buffer.indexOf("\n")) >= 0) {
        const line = buffer.slice(0, end).trim();
        buffer = buffer.slice(end + 1);
        if (!line.startsWith("data:")) continue;
        const data = line.slice(5).trim();
        if (data === "[DONE]") return;
        try {
          const content = (JSON.parse(data) as { choices?: { delta?: { content?: unknown } }[] }).choices?.[0]?.delta?.content;
          if (typeof content === "string" && content) yield content.replace(/—/g, ",");
        } catch {
          // A line that is not JSON (a comment or a partial keep-alive) carries no text.
        }
      }
    }
  } finally {
    reader.cancel().catch(() => {});
  }
}

/**
 * The chat widget posts the conversation here. This server adds the system prompt (services, packages, FAQs), asks
 * the model, and streams the answer back as plain text. Message contents are never logged.
 */
export async function POST(req: Request) {
  if (!chatConfigured()) return NextResponse.json({ error: CHAT_UNAVAILABLE }, { status: 503 });

  const origin = req.headers.get("origin");
  const self = new URL(req.url).origin;
  if (origin && origin !== self && origin !== process.env.NEXT_PUBLIC_SERVER_URL && origin !== `https://${req.headers.get("host")}`)
    return NextResponse.json({ error: "Please use the chat on the Paertner website." }, { status: 403 });
  if (Number(req.headers.get("content-length") || 0) > MAX_BYTES) return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
  const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "unknown").trim();
  if (tooMany(ip)) return NextResponse.json({ error: "You have sent a lot of messages. Please wait a little, use the quote form, or email hello@paertner.com." }, { status: 429 });

  const raw = await req.text().catch(() => "");
  if (Buffer.byteLength(raw) > MAX_BYTES) return NextResponse.json({ error: "Your message is too long." }, { status: 413 });
  let json: unknown = null;
  try {
    json = JSON.parse(raw);
  } catch {}
  const parsed = schema.safeParse(json);
  if (!parsed.success) return NextResponse.json({ error: "Please send a message of up to 2000 characters." }, { status: 400 });
  let messages = parsed.data.messages.slice(-MAX_MESSAGES);
  while (messages.length && messages[0].role !== "user") messages = messages.slice(1);
  if (!messages.length || messages[messages.length - 1].role !== "user") return NextResponse.json({ error: "The last message must be your question." }, { status: 400 });

  const unavailable = () => NextResponse.json({ error: CHAT_UNAVAILABLE }, { status: 502 });
  const { baseUrl, apiKey, model } = chatEnv();
  const upstream = new AbortController();
  let timer = setTimeout(() => upstream.abort(), FIRST_TEXT_MS);
  const stop = () => {
    clearTimeout(timer);
    upstream.abort();
  };
  req.signal.addEventListener("abort", stop);

  let chunks: AsyncGenerator<string>;
  let first = "";
  try {
    const system = await getSystemPrompt();
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      cache: "no-store",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json", Accept: "text/event-stream" },
      // Workers AI models that think first would spend the whole answer on hidden reasoning, so thinking is switched off there.
      body: JSON.stringify({ model, stream: true, max_tokens: 1200, temperature: 0.3, ...(model.startsWith("@cf/") ? { chat_template_kwargs: { enable_thinking: false } } : {}), messages: [{ role: "system", content: system }, ...messages] }),
      signal: upstream.signal,
    });
    if (!res.ok || !res.body) {
      console.error(`[chat] upstream answered ${res.status}`);
      stop();
      return unavailable();
    }
    chunks = answerText(res.body);
    // Wait for the first words, so a failed or empty answer can still be a clean 502.
    while (!first) {
      const next = await chunks.next();
      if (next.done) break;
      first = next.value.trimStart();
    }
  } catch (e) {
    console.error(`[chat] upstream failed: ${e instanceof Error ? e.name : "error"}`);
    stop();
    return unavailable();
  }
  if (!first) {
    console.error("[chat] upstream sent no text");
    stop();
    return unavailable();
  }

  clearTimeout(timer);
  timer = setTimeout(() => upstream.abort(), WHOLE_REPLY_MS);
  const encoder = new TextEncoder();
  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      controller.enqueue(encoder.encode(first));
      try {
        for await (const chunk of chunks) controller.enqueue(encoder.encode(chunk));
      } catch {
        // The answer was cut off (timeout or the visitor left); what was sent stays.
      } finally {
        clearTimeout(timer);
        req.signal.removeEventListener("abort", stop);
        try {
          controller.close();
        } catch {}
      }
    },
    cancel() {
      stop();
    },
  });
  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Accel-Buffering": "no" },
  });
}
