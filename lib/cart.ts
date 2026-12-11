import { calculateMeshLidQuote, type DimensionUnit } from './pricing'
import { isSupportedCurrency } from './currency'
import type { CurrencyCode } from './geo'

// Cart lines: a lid spec snapshot. Pure helpers only (no React, no
// DOM at module scope) so the validation rules are unit-testable and
// shared by the provider and the order box.

export interface CartItemSpec {
  length: number
  width: number
  unit: DimensionUnit
  hasFeedingWindow: boolean
  quantity: number
}

export interface CartItem extends CartItemSpec {
  id: string
  // Currency at add time — a snapshot record only. Prices are always
  // converted live from the USD quote in the *current* currency (see
  // the cart drawer), never frozen to this value.
  currency: CurrencyCode
}

export const CART_STORAGE_KEY = 'besegem:cart'
export const MAX_CART_LINES = 20
export const MAX_QUANTITY_PER_LINE = 20

export function createCartItemId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
}

// Two lines are the same lid when the physical spec matches exactly
// (same dimensions, unit and feeding-window choice). Adding the same
// spec again merges into the existing line instead of duplicating it.
export function sameCartSpec(a: CartItemSpec, b: CartItemSpec): boolean {
  return (
    a.length === b.length &&
    a.width === b.width &&
    a.unit === b.unit &&
    a.hasFeedingWindow === b.hasFeedingWindow
  )
}

// Validates one stored/added cart line. Dimensions must produce a
// valid quote (same calculateMeshLidQuote rules as checkout); quantity
// must be an integer 1–20. Currency is snapshot-only: an unsupported
// value falls back to USD instead of dropping the line.
export function validateCartItem(raw: unknown): CartItem | null {
  if (typeof raw !== 'object' || raw === null) return null
  const r = raw as Record<string, unknown>
  const { length, width, unit, hasFeedingWindow, quantity } = r
  if (typeof length !== 'number' || typeof width !== 'number') return null
  if (unit !== 'mm' && unit !== 'cm' && unit !== 'in') return null
  if (typeof hasFeedingWindow !== 'boolean') return null
  if (
    typeof quantity !== 'number' ||
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_QUANTITY_PER_LINE
  ) {
    return null
  }
  const quote = calculateMeshLidQuote({
    length,
    width,
    unit,
    hasFeedingWindow,
  })
  if (!quote.valid) return null
  const currency = isSupportedCurrency(r.currency) ? r.currency : 'USD'
  const id =
    typeof r.id === 'string' && r.id.length > 0 ? r.id : createCartItemId()
  return { id, length, width, unit, hasFeedingWindow, quantity, currency }
}

// Reads the persisted cart (null when nothing valid is stored). Guards
// on window so the static prerender never touches localStorage.
export function loadStoredCart(): CartItem[] | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY)
    if (!raw) return null
    const parsed: unknown = JSON.parse(raw)
    if (!Array.isArray(parsed)) return null
    const items = parsed
      .map(validateCartItem)
      .filter((item): item is CartItem => item !== null)
    return items.length > 0 ? items : null
  } catch {
    return null
  }
}

export function saveCart(items: readonly CartItem[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
  } catch {
    // Storage full or blocked: the cart stays in memory for the session.
  }
}

// USD unit price (cents) of one lid in this line, before quantity.
// The drawer converts this per unit with the current currency.
export function cartItemUnitUsdCents(item: CartItemSpec): number {
  const quote = calculateMeshLidQuote(item)
  return quote.valid ? quote.totalCents : 0
}
