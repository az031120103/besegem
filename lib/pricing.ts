export const MIN_SIDE_MM = 150;
export const MAX_SHORT_SIDE_MM = 600;
export const MAX_LONG_SIDE_MM = 2000;
export const MIN_PERIMETER_MM = 600;
export const MAX_PERIMETER_MM = 5200;
export const MIN_PRICE_CENTS = 2990;
export const MAX_PRICE_CENTS = 6900;
export const FEEDING_WINDOW_CENTS = 400;

export type DimensionUnit = "mm" | "cm" | "in";

export interface MeshLidDimensions {
  length: number;
  width: number;
  unit: DimensionUnit;
  hasFeedingWindow?: boolean;
}

export type QuoteErrorCode = "INVALID" | "TOO_SMALL" | "OVERSIZE";

export interface MeshLidQuote {
  valid: boolean;
  errorCode: QuoteErrorCode | null;
  errorMessage: string | null;
  longMm: number;
  shortMm: number;
  perimeterMm: number;
  baseCents: number;
  feedingWindowCents: number;
  totalCents: number;
  formattedTotal: string;
}

export function toMillimeters(value: number, unit: DimensionUnit): number {
  // Round to 0.1 mm here, not only in the quote below: 24 in × 25.4 =
  // 609.5999999999999 in floating point, and any caller displaying or
  // comparing the raw conversion would leak the tail. Rounding at the
  // source is idempotent with the quote's own 0.1 mm rounding, so prices
  // are unchanged.
  const mm =
    unit === "mm" ? value : unit === "cm" ? value * 10 : value * 25.4;
  return Math.round(mm * 10) / 10;
}

function formatUsd(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

function invalidQuote(message: string, errorCode: QuoteErrorCode): MeshLidQuote {
  return {
    valid: false,
    errorCode,
    errorMessage: message,
    longMm: 0,
    shortMm: 0,
    perimeterMm: 0,
    baseCents: 0,
    feedingWindowCents: 0,
    totalCents: 0,
    formattedTotal: "",
  };
}

export function calculateMeshLidQuote({
  length,
  width,
  unit,
  hasFeedingWindow = false,
}: MeshLidDimensions): MeshLidQuote {
  if (
    !Number.isFinite(length) ||
    !Number.isFinite(width) ||
    length <= 0 ||
    width <= 0
  ) {
    return invalidQuote(
      "Please enter positive dimensions for length and width.",
      "INVALID",
    );
  }

  const lMm = toMillimeters(length, unit);
  const wMm = toMillimeters(width, unit);
  // Round to 0.1 mm: 24 in × 25.4 = 609.5999999999999 in floating point,
  // which leaked into the displayed lid size. The final Math.round in the
  // price below absorbs the sub-cent difference, so prices are unchanged.
  const roundToTenthMm = (value: number) => Math.round(value * 10) / 10;
  const longMm = roundToTenthMm(Math.max(lMm, wMm));
  const shortMm = roundToTenthMm(Math.min(lMm, wMm));
  const perimeterMm = (longMm + shortMm) * 2;

  if (shortMm < MIN_SIDE_MM) {
    return invalidQuote(
      "Each side must be at least 15 cm (150 mm). Please check your measurements.",
      "TOO_SMALL",
    );
  }

  if (shortMm > MAX_SHORT_SIDE_MM || longMm > MAX_LONG_SIDE_MM) {
    return invalidQuote(
      "This size is beyond our standard range (max 60 cm short side, 200 cm long side). Please contact us for oversize custom orders.",
      "OVERSIZE",
    );
  }

  const baseCents = Math.round(
    MIN_PRICE_CENTS +
      ((perimeterMm - MIN_PERIMETER_MM) /
        (MAX_PERIMETER_MM - MIN_PERIMETER_MM)) *
        (MAX_PRICE_CENTS - MIN_PRICE_CENTS),
  );
  const feedingWindowCents = hasFeedingWindow ? FEEDING_WINDOW_CENTS : 0;
  const totalCents = baseCents + feedingWindowCents;

  return {
    valid: true,
    errorCode: null,
    errorMessage: null,
    longMm,
    shortMm,
    perimeterMm,
    baseCents,
    feedingWindowCents,
    totalCents,
    formattedTotal: formatUsd(totalCents),
  };
}
