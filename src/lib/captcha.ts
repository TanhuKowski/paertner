import { createHash, createHmac, randomBytes, randomInt, timingSafeEqual } from "node:crypto";

/**
 * The robot check on the quote and contact forms. It runs on this site alone: no outside service, no cookie, nothing
 * about the visitor is stored. Ticking "I am not a robot" makes the browser solve a small puzzle (find the number whose
 * hash matches); a person waits about a second, a script that sends thousands of forms pays for every one of them.
 * The answer is signed, valid for ten minutes and accepted once.
 */
const MAX = 250_000;
const TTL_MS = 10 * 60_000;
const fallback = randomBytes(32).toString("hex");
const secret = () => process.env.CAPTCHA_SECRET || process.env.PAYLOAD_SECRET || fallback;
const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const sign = (challenge: string) => createHmac("sha256", secret()).update(challenge).digest("hex");

/** Answers already used, until they expire. */
const used = new Map<string, number>();

export function newChallenge() {
  const salt = randomBytes(12).toString("hex") + "." + (Date.now() + TTL_MS);
  const challenge = sha(salt + randomInt(MAX));
  return { salt, challenge, signature: sign(challenge), max: MAX, ttl: TTL_MS };
}

/** True once for a correct, unexpired answer. */
export function checkCaptcha(token: unknown): boolean {
  if (typeof token !== "string" || !token || token.length > 600) return false;
  let answer: { salt?: unknown; number?: unknown; signature?: unknown };
  try {
    answer = JSON.parse(Buffer.from(token, "base64").toString("utf8"));
  } catch {
    return false;
  }
  const { salt, number, signature } = answer ?? {};
  if (typeof salt !== "string" || typeof signature !== "string" || typeof number !== "number" || !Number.isInteger(number) || number < 0 || number >= MAX) return false;
  const expires = Number(salt.split(".")[1]);
  const now = Date.now();
  if (!Number.isFinite(expires) || expires < now) return false;
  const challenge = sha(salt + number);
  const expected = Buffer.from(sign(challenge));
  const given = Buffer.from(signature);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return false;
  for (const [k, t] of used) if (t < now) used.delete(k);
  if (used.has(challenge)) return false;
  used.set(challenge, expires);
  return true;
}

export const CAPTCHA_ERROR = "Please tick \"I am not a robot\" and send the form again.";
