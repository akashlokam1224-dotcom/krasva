/**
 * Krasva Worker.
 *   POST /api/enquiry   checks and saves a message from the contact form
 *   /inbox              password-protected page to read and delete messages
 * Everything else is served as a plain file from dist/ and never reaches this code.
 *
 * Secrets (set with `wrangler secret put`, never in this file):
 *   INBOX_PASSWORD, INBOX_SESSION_SECRET, and optionally TURNSTILE_SECRET
 */
import { z } from "zod";
import { enquirySchema, fieldErrors, type Enquiry } from "../src/lib/enquiry";

interface KV {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, options?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(options: { prefix: string; limit?: number; cursor?: string }): Promise<{
    keys: { name: string }[];
    list_complete: boolean;
    cursor?: string;
  }>;
}
interface Limiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}
interface Env {
  ENQUIRIES: KV;
  ENQUIRY_LIMIT: Limiter;
  LOGIN_LIMIT: Limiter;
  INBOX_PASSWORD?: string;
  INBOX_SESSION_SECRET?: string;
  TURNSTILE_SECRET?: string;
}
type Stored = Enquiry & { receivedAt: string };

const PREFIX = "enquiry:";
const ONE_YEAR = 365 * 24 * 60 * 60;
const SESSION_SECONDS = 8 * 60 * 60;
const COOKIE = "krasva_inbox";
const MAX_BODY = 16_000;

const SECURITY = {
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "same-origin",
  "Cache-Control": "no-store",
  "Strict-Transport-Security": "max-age=31536000",
  "X-Robots-Tag": "noindex, nofollow",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...SECURITY, "Content-Type": "application/json; charset=utf-8" },
  });

const visitor = (request: Request) => request.headers.get("cf-connecting-ip") ?? "local";

/** Blocks forms on other websites from posting here. */
const sameOrigin = (request: Request) =>
  request.headers.get("origin") === new URL(request.url).origin;

async function readBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return null;
  const text = await request.text();
  return text.length > MAX_BODY ? null : text;
}

// ---------- enquiries ----------

const requestSchema = enquirySchema.extend({
  website: z.string().max(200).default(""),
  turnstileToken: z.string().max(2048).default(""),
});

async function passesTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret, response: token, remoteip: ip }),
  });
  return ((await res.json()) as { success?: boolean }).success === true;
}

async function saveEnquiry(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "Use the contact form." }, 405);
  if (!sameOrigin(request)) return json({ error: "Please use the form on this site." }, 403);

  const ip = visitor(request);
  if (!(await env.ENQUIRY_LIMIT.limit({ key: ip })).success) {
    return json({ error: "Too many messages at once. Please wait a minute." }, 429);
  }

  let raw: unknown;
  try {
    raw = JSON.parse((await readBody(request)) ?? "");
  } catch {
    return json({ error: "Your message could not be read." }, 400);
  }
  const parsed = requestSchema.safeParse(raw);
  if (!parsed.success) {
    return json({ error: "Please check the form.", fields: fieldErrors(parsed.error) }, 400);
  }

  const { website, turnstileToken, ...enquiry } = parsed.data;
  // A filled trap field means a bot. Answer as normal so it learns nothing, and save nothing.
  if (website) return json({ ok: true });
  if (env.TURNSTILE_SECRET && !(await passesTurnstile(turnstileToken, env.TURNSTILE_SECRET, ip))) {
    return json({ error: "The spam check did not pass. Please try again." }, 403);
  }

  const now = Date.now();
  // Counting down from a fixed number lists the newest message first.
  const key = `${PREFIX}${String(1e14 - now).padStart(15, "0")}:${crypto.randomUUID()}`;
  const record: Stored = { ...enquiry, receivedAt: new Date(now).toISOString() };
  await env.ENQUIRIES.put(key, JSON.stringify(record), { expirationTtl: ONE_YEAR });
  return json({ ok: true });
}

// ---------- inbox session ----------

const encoder = new TextEncoder();

async function sign(value: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, [
    "sign",
  ]);
  const bytes = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(value)));
  return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
}

/** Compares signatures of both values, so timing reveals nothing about either. */
async function same(a: string, b: string, secret: string): Promise<boolean> {
  const [x, y] = await Promise.all([sign(a, secret), sign(b, secret)]);
  let diff = 0;
  for (let i = 0; i < x.length; i++) diff |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return diff === 0;
}

async function isSignedIn(request: Request, secret: string): Promise<boolean> {
  const value = (request.headers.get("cookie") ?? "").match(new RegExp(`(?:^|;\\s*)${COOKIE}=([^;]+)`))?.[1];
  const [expires, signature] = value?.split(".") ?? [];
  if (!expires || !signature || !(Number(expires) > Date.now())) return false;
  return same(signature, await sign(`inbox:${expires}`, secret), secret);
}

const cookie = (value: string, maxAge: number) =>
  `${COOKIE}=${value}; Path=/inbox; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Strict`;

// ---------- inbox pages ----------

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

function html(title: string, body: string, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><link rel="icon" href="/favicon.svg"><style>
*{box-sizing:border-box}body{margin:0;background:#07080A;color:#F4F2ED;font:16px/1.6 system-ui,sans-serif}
main{max-width:760px;margin:0 auto;padding:56px 20px 96px}h1{font:300 40px/1.1 Georgia,serif;margin:0 0 6px}
p{margin:0 0 12px}.quiet{color:#A5A29C;font-size:14px}a{color:#D8C39E}
header{display:flex;justify-content:space-between;align-items:end;gap:16px;margin-bottom:28px}
article{border-top:1px solid #ffffff1f;padding:22px 0}article h2{font-size:18px;font-weight:600;margin:0}
.message{white-space:pre-wrap;overflow-wrap:anywhere;margin:12px 0}
button{font:inherit;font-size:14px;color:#F4F2ED;background:none;border:1px solid #ffffff38;border-radius:99px;padding:8px 16px;cursor:pointer}
button:hover{border-color:#D8C39E}button.main{background:#D8C39E;color:#07080A;border-color:#D8C39E;font-weight:600}
input{font:inherit;width:100%;padding:12px 14px;margin:6px 0 16px;border-radius:12px;border:1px solid #ffffff38;background:#0E1014;color:#F4F2ED}
.error{color:#EDB266}:focus-visible{outline:2px solid #D8C39E;outline-offset:3px}
</style></head><body><main>${body}</main></body></html>`,
    {
      status,
      headers: {
        ...SECURITY,
        "Content-Type": "text/html; charset=utf-8",
        "Content-Security-Policy":
          "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
        ...headers,
      },
    }
  );
}

const goToInbox = (headers: Record<string, string> = {}) =>
  new Response(null, { status: 303, headers: { ...SECURITY, Location: "/inbox", ...headers } });

const loginPage = (error = "", status = 200) =>
  html(
    "Inbox sign-in",
    `<h1>Inbox</h1><p class="quiet">Messages from the contact form.</p>
<form method="post" action="/inbox/login" style="max-width:360px;margin-top:28px">
<label for="password">Password</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus>
${error ? `<p class="error" role="alert">${error}</p>` : ""}<button class="main">Sign in</button></form>`,
    status
  );

async function listPage(env: Env, cursor?: string): Promise<Response> {
  const page = await env.ENQUIRIES.list({ prefix: PREFIX, limit: 40, cursor });
  const items = await Promise.all(
    page.keys.map(async ({ name }) => {
      const value = await env.ENQUIRIES.get(name);
      if (!value) return "";
      const m = JSON.parse(value) as Stored;
      const when = new Date(m.receivedAt).toLocaleString("en-IN", {
        timeZone: "Asia/Kolkata",
        dateStyle: "medium",
        timeStyle: "short",
      });
      const reply = m.contact.includes("@")
        ? `<a href="mailto:${esc(encodeURIComponent(m.contact).replace("%40", "@"))}">${esc(m.contact)}</a>`
        : esc(m.contact);
      return `<article><h2>${esc(m.name)}</h2><p class="quiet">${reply} · ${esc(when)}</p>
${m.scope ? `<p>Needs: ${esc(m.scope)}</p>` : ""}<p class="message">${esc(m.message)}</p>
<details><summary class="quiet">Delete</summary><form method="post" action="/inbox/delete" style="margin-top:10px">
<input type="hidden" name="key" value="${esc(name)}"><button>Delete this message for good</button></form></details></article>`;
    })
  );
  return html(
    "Inbox",
    `<header><div><h1>Inbox</h1><p class="quiet" style="margin:0">Newest first. Messages delete themselves after 12 months.</p></div>
<form method="post" action="/inbox/logout"><button>Sign out</button></form></header>
${items.join("") || "<p>No messages yet. New ones can take up to a minute to appear.</p>"}
${!page.list_complete && page.cursor ? `<p><a href="/inbox?cursor=${encodeURIComponent(page.cursor)}">Older messages</a></p>` : ""}`
  );
}

async function inbox(request: Request, env: Env, url: URL): Promise<Response> {
  const { INBOX_PASSWORD: password, INBOX_SESSION_SECRET: secret } = env;
  // No built-in fallback: without both secrets the inbox stays shut.
  if (!password || !secret) return html("Inbox", "<h1>Inbox</h1><p>The inbox is not set up yet.</p>", 503);

  if (request.method === "GET") {
    if (url.pathname !== "/inbox") return goToInbox();
    return (await isSignedIn(request, secret))
      ? listPage(env, url.searchParams.get("cursor") ?? undefined)
      : loginPage();
  }
  if (request.method !== "POST" || !sameOrigin(request)) return loginPage("Please sign in again.", 403);
  const form = new URLSearchParams((await readBody(request)) ?? "");

  if (url.pathname === "/inbox/login") {
    if (!(await env.LOGIN_LIMIT.limit({ key: visitor(request) })).success) {
      return loginPage("Too many tries. Wait a minute.", 429);
    }
    if (!(await same(form.get("password") ?? "", password, secret))) return loginPage("That password is not right.", 401);
    const expires = String(Date.now() + SESSION_SECONDS * 1000);
    return goToInbox({ "Set-Cookie": cookie(`${expires}.${await sign(`inbox:${expires}`, secret)}`, SESSION_SECONDS) });
  }

  if (!(await isSignedIn(request, secret))) return loginPage("Please sign in again.", 401);
  if (url.pathname === "/inbox/logout") return goToInbox({ "Set-Cookie": cookie("", 0) });
  if (url.pathname === "/inbox/delete") {
    const key = form.get("key") ?? "";
    if (key.startsWith(PREFIX)) await env.ENQUIRIES.delete(key);
    return goToInbox();
  }
  return goToInbox();
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    try {
      if (url.pathname === "/api/enquiry") return await saveEnquiry(request, env);
      if (url.pathname === "/inbox" || url.pathname.startsWith("/inbox/")) return await inbox(request, env, url);
      return json({ error: "Not found." }, 404);
    } catch (error) {
      console.error("request failed", url.pathname, error instanceof Error ? error.message : "unknown");
      return json({ error: "Something went wrong on our side. Your message was not saved." }, 500);
    }
  },
};
