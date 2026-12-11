/**
 * The site assistant talks to any OpenAI-compatible chat completions API. Three settings switch it on:
 * AI_BASE_URL (for example https://api.cloudflare.com/client/v4/accounts/<id>/ai/v1), AI_API_KEY and AI_MODEL.
 */
export function chatEnv() {
  return {
    baseUrl: (process.env.AI_BASE_URL || "").trim().replace(/\/+$/, ""),
    apiKey: (process.env.AI_API_KEY || "").trim(),
    model: (process.env.AI_MODEL || "").trim(),
  };
}

export function chatConfigured() {
  const { baseUrl, apiKey, model } = chatEnv();
  return Boolean(baseUrl && apiKey && model);
}

export const CHAT_UNAVAILABLE = "The assistant is not available right now. Please use the quote form or email hello@paertner.com.";
