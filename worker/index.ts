import { calculateMeshLidQuote, type DimensionUnit } from "../lib/pricing";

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
    return env.ASSETS.fetch(request);
  },
};
