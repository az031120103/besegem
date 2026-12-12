import { ALLOWED_SHIPPING_COUNTRIES, countryToCurrency, countryToUnit, normalizeCountryCode } from "../lib/geo";
import { computeCheckoutAmounts, decodeCheckoutItems, encodeCheckoutItems, parseCheckoutBody } from "../lib/checkout";
import {
  buildFallbackRatesResponse,
  FALLBACK_RATES,
  pickRates,
  RATES_FETCH_TIMEOUT_MS,
  RATES_TTL_SECONDS,
  RATES_UPSTREAM_URL,
  type RatesResponse,
  type RatesSource,
} from "../lib/rates";

interface Env {
  STRIPE_SECRET_KEY?: string;
  // Contact-form email delivery via Resend. RESEND_API_KEY is required
  // for POST /api/contact; CONTACT_FROM_EMAIL optionally overrides the
  // sender (must be on a Resend-verified domain).
  RESEND_API_KEY?: string;
  CONTACT_FROM_EMAIL?: string;
  ASSETS: { fetch(request: Request): Promise<Response> };
}

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function cleanError(status: number, message: string, errorCode?: string | null): Response {
  return json(errorCode ? { error: message, errorCode } : { error: message }, status);
}

async function handleCheckout(request: Request, env: Env): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return cleanError(400, "Request body must be valid JSON.");
  }

  // One parser for both shapes: the legacy single-item body and the
  // multi-item {items, currency} body. Every line is re-validated and
  // re-priced from its spec alone — the frontend never sends amounts,
  // so a forged request cannot change what is charged.
  const parsed = parseCheckoutBody(body);
  if (!parsed.ok) {
    return cleanError(400, parsed.error, parsed.errorCode);
  }
  const { currency, lines, mode } = parsed;

  if (!env.STRIPE_SECRET_KEY) {
    return cleanError(500, "Payment service is not configured.");
  }

  // Authoritative conversion: the server recomputes the charge from the
  // USD quotes and its own rates (live/cache/fallback). Zero-decimal
  // currencies (JPY/CLP/VND) convert to whole units, not cents.
  const ratesData = await getRates();
  let rate = currency === "USD" ? 1 : ratesData.rates[currency];
  // The rate source for observability (Stripe metadata + response):
  // live, cache, or fallback. getRates() only ever returns complete
  // tables now, but if a rate is still missing for any reason, fall
  // back to the built-in table — which covers every supported
  // currency — instead of blocking checkout. Only a currency missing
  // from the fallback table too (impossible for a supported currency)
  // still errors.
  let ratesSource: RatesSource = ratesData.source;
  if (typeof rate !== "number" || !Number.isFinite(rate) || rate <= 0) {
    const fallbackRate = FALLBACK_RATES[currency];
    if (
      typeof fallbackRate === "number" &&
      Number.isFinite(fallbackRate) &&
      fallbackRate > 0
    ) {
      rate = fallbackRate;
      ratesSource = "fallback";
    } else {
      return cleanError(500, "Exchange rates are unavailable. Please try again.");
    }
  }
  const { perLineMinor, totalMinor, usdTotalCents } = computeCheckoutAmounts(lines, rate, currency);

  const origin = new URL(request.url).origin;
  const form = new URLSearchParams();
  form.set("mode", "payment");
  form.set("success_url", `${origin}/order?session_id={CHECKOUT_SESSION_ID}`);
  form.set("cancel_url", `${origin}/products/magnetic-aquarium-mesh-lid`);
  form.set("phone_number_collection[enabled]", "true");
  for (const country of ALLOWED_SHIPPING_COUNTRIES) {
    form.append("shipping_address_collection[allowed_countries][]", country);
  }
  form.set("shipping_options[0][shipping_rate_data][type]", "fixed_amount");
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][amount]", "0");
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", currency.toLowerCase());
  form.set(
    "shipping_options[0][shipping_rate_data][display_name]",
    "Free Worldwide Shipping",
  );
  lines.forEach((line, index) => {
    form.set(`line_items[${index}][price_data][currency]`, currency.toLowerCase());
    form.set(`line_items[${index}][price_data][unit_amount]`, String(perLineMinor[index]));
    form.set(`line_items[${index}][quantity]`, String(line.quantity));
    form.set(
      `line_items[${index}][price_data][product_data][name]`,
      `Custom Magnetic Aquarium Mesh Lid (${line.quote.longMm}×${line.quote.shortMm} mm)`,
    );
    form.set(
      `line_items[${index}][price_data][product_data][description]`,
      `${line.quote.longMm}×${line.quote.shortMm} mm mesh lid${
        line.hasFeedingWindow ? " with feeding window" : ""
      }. Free worldwide shipping included.`,
    );
  });
  if (mode === "single") {
    // Legacy single-item metadata, unchanged.
    const line = lines[0];
    form.set("metadata[lengthInput]", String(line.length));
    form.set("metadata[widthInput]", String(line.width));
    form.set("metadata[unit]", line.unit);
    form.set("metadata[longMm]", String(line.quote.longMm));
    form.set("metadata[shortMm]", String(line.quote.shortMm));
    form.set("metadata[perimeterMm]", String(line.quote.perimeterMm));
    form.set("metadata[hasFeedingWindow]", String(line.hasFeedingWindow));
    form.set("metadata[baseCents]", String(line.quote.baseCents));
    form.set("metadata[feedingWindowCents]", String(line.quote.feedingWindowCents));
    form.set("metadata[totalCents]", String(line.quote.totalCents));
    form.set("metadata[quantity]", String(line.quantity));
    form.set("metadata[currency]", currency);
    form.set("metadata[usdTotalCents]", String(line.quote.totalCents));
    form.set("metadata[unitAmountCents]", String(perLineMinor[0]));
    form.set("metadata[exchangeRate]", String(rate));
    form.set("metadata[ratesSource]", ratesSource);
  } else {
    // Multi-item metadata: one compact value encoding every line's
    // spec and converted unit amount (see lib/checkout.ts). About
    // 20 chars per line, so 20 lines stay under Stripe's 500-char
    // metadata value limit.
    form.set("metadata[items]", encodeCheckoutItems(lines, perLineMinor));
    form.set("metadata[itemCount]", String(lines.length));
    form.set("metadata[currency]", currency);
    form.set("metadata[usdTotalCents]", String(usdTotalCents));
    form.set("metadata[unitAmountCents]", String(totalMinor));
    form.set("metadata[exchangeRate]", String(rate));
    form.set("metadata[ratesSource]", ratesSource);
  }

  let stripeResponse: Response;
  try {
    stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.STRIPE_SECRET_KEY}`,
        "content-type": "application/x-www-form-urlencoded",
      },
      body: form.toString(),
    });
  } catch {
    return cleanError(502, "Could not reach the payment service. Please try again.");
  }

  const session = await stripeResponse.json() as { url?: string; id?: string; error?: { message?: string } };
  if (!stripeResponse.ok || !session.url || !session.id) {
    return cleanError(502, session.error?.message ?? "Payment session could not be created. Please try again.");
  }

  return json({
    url: session.url,
    sessionId: session.id,
    currency,
    ratesSource,
    // Single item: the per-unit converted amount (as before). Multi
    // item: the total charged amount (all lines, all quantities).
    amountCents: mode === "single" ? perLineMinor[0] : totalMinor,
    quantity: lines.reduce((sum, line) => sum + line.quantity, 0),
  }, 200);
}

interface OrderSession {
  id?: string;
  status?: string;
  payment_status?: string;
  amount_total?: number;
  currency?: string;
  created?: number;
  customer_details?: { name?: string | null; email?: string | null };
  shipping_details?: {
    address?: { city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null } | null;
  };
  metadata?: Record<string, string>;
}

async function handleOrder(request: Request, env: Env): Promise<Response> {
  const sessionId = new URL(request.url).searchParams.get("session_id") ?? "";
  if (!/^cs_[a-zA-Z0-9_]+$/.test(sessionId)) {
    return cleanError(400, "Invalid session id.");
  }
  if (!env.STRIPE_SECRET_KEY) {
    return cleanError(500, "Payment service is not configured.");
  }

  let stripeResponse: Response;
  try {
    stripeResponse = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(sessionId)}`,
      { headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` } },
    );
  } catch {
    return cleanError(502, "Could not reach the payment service. Please try again.");
  }

  const session = await stripeResponse.json() as OrderSession & { error?: { message?: string } };
  if (!stripeResponse.ok || !session.id) {
    return cleanError(502, session.error?.message ?? "Order details could not be retrieved.");
  }

  const address = session.shipping_details?.address ?? null;
  const metadata = session.metadata ?? {};
  const items = decodeCheckoutItems(metadata.items);

  return json(
    {
      sessionId: session.id,
      status: session.status ?? null,
      paymentStatus: session.payment_status ?? null,
      amountTotalCents: session.amount_total ?? null,
      currency: session.currency ?? null,
      createdAt: session.created ?? null,
      customerName: session.customer_details?.name ?? null,
      customerEmail: session.customer_details?.email ?? null,
      shipping: address
        ? {
            city: address.city ?? null,
            state: address.state ?? null,
            postalCode: address.postal_code ?? null,
            country: address.country ?? null,
          }
        : null,
      // Multi-item orders carry the per-line spec in metadata.items;
      // single-item orders keep the legacy specs shape unchanged.
      ...(items ? { items, itemCount: items.length } : {}),
      specs: {
        lengthInput: metadata.lengthInput ?? null,
        widthInput: metadata.widthInput ?? null,
        unit: metadata.unit ?? null,
        longMm: metadata.longMm ?? null,
        shortMm: metadata.shortMm ?? null,
        perimeterMm: metadata.perimeterMm ?? null,
        hasFeedingWindow: metadata.hasFeedingWindow === "true",
        baseCents: metadata.baseCents ?? null,
        feedingWindowCents: metadata.feedingWindowCents ?? null,
        totalCents: metadata.totalCents ?? null,
        quantity: metadata.quantity ?? null,
        currency: metadata.currency ?? null,
        unitAmountCents: metadata.unitAmountCents ?? null,
      },
    },
    200,
  );
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);

    if (pathname === "/api/checkout" && request.method === "POST") {
      return handleCheckout(request, env);
    }
    if (pathname === "/api/order" && request.method === "GET") {
      return handleOrder(request, env);
    }
    if (pathname === "/api/geo" && request.method === "GET") {
      return handleGeo(request);
    }
    if (pathname === "/api/rates" && request.method === "GET") {
      return handleRates(request);
    }
    if (pathname === "/api/contact") {
      if (request.method !== "POST") {
        return cleanError(405, "Method not allowed.");
      }
      return handleContact(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};

// Visitor geography from Cloudflare's CF-IPCountry header. Missing or
// unrecognized country falls back to US defaults; this never throws.
function handleGeo(request: Request): Response {
  const country = normalizeCountryCode(request.headers.get("cf-ipcountry"));
  return json(
    {
      country: country ?? "US",
      currency: countryToCurrency(country),
      unit: countryToUnit(country),
    },
    200,
  );
}

// Exchange rates (USD base) with layered caching and a built-in fallback:
// in-memory cache -> Cache API -> live upstream (4s timeout) -> stale
// cache -> fallback table. A rate outage always ends in a 200 with
// source 'cache' or 'fallback', never in a failed request. Cached tables
// are validated for completeness (pickRates) before being served — a
// partial table from an older deployment must never reach checkout.
// Shared by /api/rates and by checkout, which converts amounts with the
// same rates, so the displayed price and the charged amount use one rate
// source.
let ratesMemory: { at: number; payload: RatesResponse } | null = null;
const RATES_CACHE_KEY = new Request("https://rates.besegem.local/api/rates?base=USD", {
  method: "GET",
});

// Cloudflare Workers expose the edge cache as `caches.default`, which the
// DOM lib's CacheStorage type does not declare.
function edgeCache(): Cache {
  return (caches as CacheStorage & { default: Cache }).default;
}

async function getRates(): Promise<RatesResponse> {
  const now = Date.now();
  if (ratesMemory && now - ratesMemory.at < RATES_TTL_SECONDS * 1000) {
    return { ...ratesMemory.payload, source: "cache" };
  }

  let stale: RatesResponse | null = null;
  try {
    const cached = await edgeCache().match(RATES_CACHE_KEY);
    if (cached) {
      const payload = (await cached.json()) as RatesResponse;
      // A cached table must cover every supported currency. Entries
      // written by a pre-93 deployment (same cache key, 30 rates)
      // would otherwise be served with currencies missing, and
      // checkout in one of those currencies would fail with
      // "Exchange rates are unavailable" even though the built-in
      // fallback table has the rate. pickRates() is the all-or-nothing
      // completeness check: a partial table is ignored outright and
      // the request falls through to the live fetch (then the
      // fallback table), never served as "cache".
      const complete =
        payload && typeof payload.updatedAt === "string" ? pickRates(payload) : null;
      if (!complete) {
        // Partial or malformed cached table — ignore it.
      } else if (now - Date.parse(payload.updatedAt) < RATES_TTL_SECONDS * 1000) {
        ratesMemory = { at: now, payload };
        return { ...payload, source: "cache" };
      } else {
        stale = payload;
      }
    }
  } catch {
    // Cache API unavailable (local dev) — continue to the live fetch.
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), RATES_FETCH_TIMEOUT_MS);
  try {
    const upstream = await fetch(RATES_UPSTREAM_URL, {
      signal: controller.signal,
      headers: { accept: "application/json" },
    });
    if (!upstream.ok) throw new Error(`upstream status ${upstream.status}`);
    const rates = pickRates(await upstream.json());
    if (!rates) throw new Error("upstream rates malformed");
    const payload: RatesResponse = {
      base: "USD",
      rates,
      updatedAt: new Date().toISOString(),
      source: "live",
      ttlSeconds: RATES_TTL_SECONDS,
    };
    ratesMemory = { at: now, payload };
    try {
      await edgeCache().put(
        RATES_CACHE_KEY,
        new Response(JSON.stringify(payload), {
          headers: {
            "content-type": "application/json",
            "cache-control": `public, max-age=${RATES_TTL_SECONDS}`,
          },
        }),
      );
    } catch {
      // A cache write failure must not fail the request.
    }
    return payload;
  } catch {
    if (stale) return { ...stale, source: "cache" };
    if (ratesMemory) return { ...ratesMemory.payload, source: "cache" };
    return buildFallbackRatesResponse();
  } finally {
    clearTimeout(timer);
  }
}

async function handleRates(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const base = (url.searchParams.get("base") ?? "USD").toUpperCase();
  if (base !== "USD") {
    return cleanError(400, "Only USD base is supported.");
  }
  return json(await getRates(), 200);
}

// Contact form submissions (POST /api/contact). Validated here, then
// forwarded to support@besegem.com through Resend with the visitor's
// address as reply-to. The honeypot field ("website"/"company") is
// invisible to people; a filled honeypot means a bot, so the request
// is silently accepted and no email is sent.
const CONTACT_TOPICS = new Set([
  "Custom tank sizing",
  "Brand & model compatibility",
  "Oversize lid (> 150 × 60 cm)",
  "Order & warranty",
  "Other",
]);
const CONTACT_NAME_MAX = 100;
const CONTACT_EMAIL_MAX = 254;
const CONTACT_TANK_MAX = 200;
const CONTACT_MESSAGE_MAX = 2000;
const CONTACT_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTACT_TO_EMAIL = "support@besegem.com";
const CONTACT_DEFAULT_FROM = "BESEGEM <noreply@besegem.com>";

// Basic per-IP rate limit: at most 5 accepted submissions per
// 10 minutes. In-memory only, so it is per-isolate — enough to blunt
// casual form spam without a KV/Durable Object dependency.
const CONTACT_RATE_LIMIT = 5;
const CONTACT_RATE_WINDOW_MS = 10 * 60 * 1000;
const contactRateLog = new Map<string, number[]>();

function contactRateLimited(ip: string, now: number): boolean {
  const recent = (contactRateLog.get(ip) ?? []).filter(
    (at) => now - at < CONTACT_RATE_WINDOW_MS,
  );
  if (recent.length >= CONTACT_RATE_LIMIT) {
    contactRateLog.set(ip, recent);
    return true;
  }
  recent.push(now);
  contactRateLog.set(ip, recent);
  if (contactRateLog.size > 1000) {
    for (const [key, stamps] of contactRateLog) {
      if (stamps.every((at) => now - at >= CONTACT_RATE_WINDOW_MS)) {
        contactRateLog.delete(key);
      }
    }
  }
  return false;
}

function contactField(body: Record<string, unknown>, key: string): string {
  const value = body[key];
  return typeof value === "string" ? value.trim() : "";
}

async function handleContact(request: Request, env: Env): Promise<Response> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return cleanError(400, "Request body must be valid JSON.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return cleanError(400, "Request body must be an object.");
  }
  const fields = body as Record<string, unknown>;

  // Honeypot hit: pretend success, send nothing.
  if (contactField(fields, "website") || contactField(fields, "company")) {
    return json({ ok: true }, 200);
  }

  const name = contactField(fields, "name");
  const email = contactField(fields, "email");
  const topic = contactField(fields, "topic");
  const tank = contactField(fields, "tank");
  const message = contactField(fields, "message");

  if (!name || !email || !message) {
    return cleanError(400, "Name, email and message are required.");
  }
  if (name.length > CONTACT_NAME_MAX) {
    return cleanError(400, `Name must be ${CONTACT_NAME_MAX} characters or fewer.`);
  }
  if (email.length > CONTACT_EMAIL_MAX || !CONTACT_EMAIL_PATTERN.test(email)) {
    return cleanError(400, "Please enter a valid email address.");
  }
  if (!CONTACT_TOPICS.has(topic)) {
    return cleanError(400, "Please choose a topic.");
  }
  if (tank.length > CONTACT_TANK_MAX) {
    return cleanError(
      400,
      `Tank brand / model or dimensions must be ${CONTACT_TANK_MAX} characters or fewer.`,
    );
  }
  if (message.length > CONTACT_MESSAGE_MAX) {
    return cleanError(400, `Message must be ${CONTACT_MESSAGE_MAX} characters or fewer.`);
  }

  const ip = request.headers.get("cf-connecting-ip") ?? "unknown";
  if (contactRateLimited(ip, Date.now())) {
    return cleanError(429, "Too many messages. Please try again later.");
  }

  if (!env.RESEND_API_KEY) {
    console.error(
      "POST /api/contact: RESEND_API_KEY is not configured; message not sent.",
    );
    return cleanError(
      503,
      "Our contact form is temporarily unavailable. Please email support@besegem.com instead.",
    );
  }

  const subjectName = name.replace(/[\r\n]+/g, " ");
  let resendResponse: Response;
  try {
    resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "content-type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL || CONTACT_DEFAULT_FROM,
        to: [CONTACT_TO_EMAIL],
        reply_to: email,
        subject: `[Contact] ${topic} — ${subjectName}`,
        text: [
          `Name: ${name}`,
          `Email: ${email}`,
          `Topic: ${topic}`,
          `Tank Brand / Model or Outer Dimensions: ${tank || "(not provided)"}`,
          "",
          message,
        ].join("\n"),
      }),
    });
  } catch {
    console.error("POST /api/contact: could not reach the Resend API.");
    return cleanError(502, "Your message could not be sent. Please try again.");
  }
  if (!resendResponse.ok) {
    console.error(
      `POST /api/contact: Resend API returned status ${resendResponse.status}.`,
    );
    return cleanError(502, "Your message could not be sent. Please try again.");
  }

  return json({ ok: true }, 200);
}
