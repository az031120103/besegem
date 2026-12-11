import { calculateMeshLidQuote, type DimensionUnit } from "../lib/pricing";
import { countryToCurrency, countryToUnit, normalizeCountryCode } from "../lib/geo";
import {
  buildFallbackRatesResponse,
  pickRates,
  RATES_FETCH_TIMEOUT_MS,
  RATES_TTL_SECONDS,
  RATES_UPSTREAM_URL,
  type RatesResponse,
} from "../lib/rates";

interface Env {
  STRIPE_SECRET_KEY?: string;
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const ALLOWED_SHIPPING_COUNTRIES = [
  "US", "CA", "GB", "AU", "NZ", "DE", "FR", "IT", "ES", "NL", "BE", "AT",
  "CH", "SE", "NO", "DK", "FI", "IE", "PT", "PL", "CZ", "JP", "SG", "KR",
  "HK", "TW", "MY", "AE", "IL", "MX", "BR",
];

function json(body: unknown, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function cleanError(status: number, message: string, errorCode?: string | null): Response {
  return json(errorCode ? { error: message, errorCode } : { error: message }, status);
}

function isValidUnit(unit: unknown): unit is DimensionUnit {
  return unit === "mm" || unit === "cm" || unit === "in";
}

async function handleCheckout(request: Request, env: Env): Promise<Response> {
  let body: {
    length?: unknown;
    width?: unknown;
    unit?: unknown;
    hasFeedingWindow?: unknown;
    quantity?: unknown;
  };
  try {
    body = await request.json();
  } catch {
    return cleanError(400, "Request body must be valid JSON.");
  }

  const unit = body.unit;
  if (typeof body.length !== "number" || typeof body.width !== "number" || !isValidUnit(unit)) {
    return cleanError(400, "Please provide length, width, and a unit (mm, cm, or in).");
  }
  if (typeof body.hasFeedingWindow !== "boolean") {
    return cleanError(400, "hasFeedingWindow must be true or false.");
  }

  let quantity = 1;
  if (body.quantity !== undefined) {
    if (
      typeof body.quantity !== "number" ||
      !Number.isInteger(body.quantity) ||
      body.quantity < 1 ||
      body.quantity > 20
    ) {
      return cleanError(400, "Quantity must be a whole number between 1 and 20.");
    }
    quantity = body.quantity;
  }

  const quote = calculateMeshLidQuote({
    length: body.length,
    width: body.width,
    unit,
    hasFeedingWindow: body.hasFeedingWindow,
  });
  if (!quote.valid) {
    return cleanError(400, quote.errorMessage ?? "Invalid dimensions.", quote.errorCode);
  }

  if (!env.STRIPE_SECRET_KEY) {
    return cleanError(500, "Payment service is not configured.");
  }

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
  form.set("shipping_options[0][shipping_rate_data][fixed_amount][currency]", "usd");
  form.set(
    "shipping_options[0][shipping_rate_data][display_name]",
    "Free Worldwide Shipping",
  );
  form.set("line_items[0][price_data][currency]", "usd");
  form.set("line_items[0][price_data][unit_amount]", String(quote.totalCents));
  form.set("line_items[0][quantity]", String(quantity));
  form.set(
    "line_items[0][price_data][product_data][name]",
    `Custom Magnetic Aquarium Mesh Lid (${quote.longMm}×${quote.shortMm} mm)`,
  );
  form.set(
    "line_items[0][price_data][product_data][description]",
    `${quote.longMm}×${quote.shortMm} mm mesh lid${
      body.hasFeedingWindow ? " with feeding window" : ""
    }. Free worldwide shipping included.`,
  );
  form.set("metadata[lengthInput]", String(body.length));
  form.set("metadata[widthInput]", String(body.width));
  form.set("metadata[unit]", unit);
  form.set("metadata[longMm]", String(quote.longMm));
  form.set("metadata[shortMm]", String(quote.shortMm));
  form.set("metadata[perimeterMm]", String(quote.perimeterMm));
  form.set("metadata[hasFeedingWindow]", String(body.hasFeedingWindow));
  form.set("metadata[baseCents]", String(quote.baseCents));
  form.set("metadata[feedingWindowCents]", String(quote.feedingWindowCents));
  form.set("metadata[totalCents]", String(quote.totalCents));
  form.set("metadata[quantity]", String(quantity));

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

  return json({ url: session.url, sessionId: session.id }, 200);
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
// source 'cache' or 'fallback', never in a failed request.
let ratesMemory: { at: number; payload: RatesResponse } | null = null;

// Cloudflare Workers expose the edge cache as `caches.default`, which the
// DOM lib's CacheStorage type does not declare.
function edgeCache(): Cache {
  return (caches as CacheStorage & { default: Cache }).default;
}

async function handleRates(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const base = (url.searchParams.get("base") ?? "USD").toUpperCase();
  if (base !== "USD") {
    return cleanError(400, "Only USD base is supported.");
  }
  const now = Date.now();
  if (ratesMemory && now - ratesMemory.at < RATES_TTL_SECONDS * 1000) {
    return json({ ...ratesMemory.payload, source: "cache" }, 200);
  }

  const cacheKey = new Request(request.url, { method: "GET" });
  let stale: RatesResponse | null = null;
  try {
    const cached = await edgeCache().match(cacheKey);
    if (cached) {
      const payload = (await cached.json()) as RatesResponse;
      if (
        payload &&
        typeof payload.updatedAt === "string" &&
        now - Date.parse(payload.updatedAt) < RATES_TTL_SECONDS * 1000
      ) {
        ratesMemory = { at: now, payload };
        return json({ ...payload, source: "cache" }, 200);
      }
      stale = payload;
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
        cacheKey,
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
    return json(payload, 200);
  } catch {
    if (stale) return json({ ...stale, source: "cache" }, 200);
    if (ratesMemory) return json({ ...ratesMemory.payload, source: "cache" }, 200);
    return json(buildFallbackRatesResponse(), 200);
  } finally {
    clearTimeout(timer);
  }
}
