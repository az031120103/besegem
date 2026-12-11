'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { Minus, Plus, Truck } from 'lucide-react'

import { calculateMeshLidQuote, FEEDING_WINDOW_CENTS, type DimensionUnit } from '@/lib/pricing'
import { loadStoredUnit, saveUnitPreference } from '@/lib/geo'
import { useVisitorDefaults } from '@/lib/use-visitor-defaults'
import { useCurrencyUnitSync } from '@/lib/use-currency-unit-sync'
import { useCurrency } from '@/components/currency-provider'
import { useCart } from '@/components/cart-provider'
import { INQUIRY_EMAIL } from '@/lib/checkout-config'

const UNITS: DimensionUnit[] = ['in', 'cm', 'mm']

const UNIT_LABELS: Record<DimensionUnit, string> = {
  in: 'in',
  cm: 'cm',
  mm: 'mm',
}

// Example values shown as grey placeholder text (never real values):
// the 24 × 12 in footprint is the common 29-gallon size, 60 × 30 cm
// is the guide default. The unit switch below keeps the placeholders
// in the currently selected unit.
const PLACEHOLDERS: Record<DimensionUnit, { length: string; width: string }> = {
  in: { length: 'e.g. 24', width: 'e.g. 12' },
  cm: { length: 'e.g. 60', width: 'e.g. 30' },
  mm: { length: 'e.g. 610', width: 'e.g. 305' },
}

// Plain dimension entry: digits and one decimal point with at most 2 decimal
// places, no leading zeros ("02000" becomes "2000"). Kept as strings so the
// displayed value is always exactly the sanitized text.
function sanitizeDimensionInput(raw: string): string {
  let cleaned = raw.replace(/[^0-9.]/g, '')
  const dotIndex = cleaned.indexOf('.')
  if (dotIndex !== -1) {
    const intPart = cleaned.slice(0, dotIndex)
    const decPart = cleaned
      .slice(dotIndex + 1)
      .replace(/\./g, '')
      .slice(0, 2)
    cleaned = `${intPart}.${decPart}`
  }
  const [intPart, decPart] = cleaned.split('.')
  const trimmedInt = intPart.replace(/^0+(?=\d)/, '')
  return decPart === undefined ? trimmedInt : `${trimmedInt}.${decPart}`
}

function parseDimension(value: string): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : 0
}

const MM_PER_UNIT: Record<DimensionUnit, number> = { in: 25.4, cm: 10, mm: 1 }

// At most 2 decimals, trailing zeros trimmed ("609.6", "24", "60.96").
function formatDimensionValue(value: number): string {
  return String(Math.round(value * 100) / 100)
}

function convertDimensionValue(value: string, from: DimensionUnit, to: DimensionUnit): string {
  if (from === to) return value
  const trimmed = value.trim()
  if (trimmed === '') return value
  const parsed = Number(trimmed)
  if (!Number.isFinite(parsed)) return value
  return formatDimensionValue((parsed * MM_PER_UNIT[from]) / MM_PER_UNIT[to])
}

// Lid size in the currently selected unit only.
function formatLidSize(longMm: number, shortMm: number, unit: DimensionUnit): string {
  const factor = MM_PER_UNIT[unit]
  return `${formatDimensionValue(longMm / factor)} × ${formatDimensionValue(shortMm / factor)} ${UNIT_LABELS[unit]}`
}

interface CheckoutResponse {
  url?: string
  error?: string
  currency?: string
  amountCents?: number
  quantity?: number
}

export interface MeshLidOrderBoxProps {
  // Typical footprint of the guide this box sits on, in centimetres.
  defaultLengthCm?: number
  defaultWidthCm?: number
  defaultUnit?: DimensionUnit
  defaultHasFeedingWindow?: boolean
  // Controlled mode: unit + dimensions live in the parent section so the
  // fit calculator and the order box stay in sync.
  unit?: DimensionUnit
  length?: string
  width?: string
  onUnitChange?: (unit: DimensionUnit) => void
  onLengthChange?: (value: string) => void
  onWidthChange?: (value: string) => void
  // On pages that already show the fit calculator next to this box, hide
  // the duplicate unit + dimension inputs here; Lid size, price and
  // checkout keep reading the shared state above.
  hideDimensionInputs?: boolean
}

export function MeshLidOrderBox({
  defaultLengthCm,
  defaultWidthCm,
  defaultUnit = 'in',
  defaultHasFeedingWindow = true,
  unit: controlledUnit,
  length: controlledLength,
  width: controlledWidth,
  onUnitChange,
  onLengthChange,
  onWidthChange,
  hideDimensionInputs = false,
}: MeshLidOrderBoxProps = {}) {
  // The unit starts from the stored preference (lazy initializer, so
  // the first client render already shows it) and falls back to the
  // page default. Dimensions are converted into that same unit, so a
  // returning visitor never sees the default unit flash first.
  const [internalUnit, setInternalUnit] = useState<DimensionUnit>(
    () => loadStoredUnit() ?? defaultUnit,
  )
  // Dimensions start empty in uncontrolled mode: no pre-filled size,
  // only example placeholders. A guide that passes its tank size via
  // defaultLengthCm/defaultWidthCm still prefills (that is a real
  // size, not a default), and ?length=/?width= deep links still
  // prefill through the effect below.
  const [internalLength, setInternalLength] = useState<string>(() => {
    const unit0 = loadStoredUnit() ?? defaultUnit
    return defaultLengthCm !== undefined
      ? convertDimensionValue(String(defaultLengthCm), 'cm', unit0)
      : ''
  })
  const [internalWidth, setInternalWidth] = useState<string>(() => {
    const unit0 = loadStoredUnit() ?? defaultUnit
    return defaultWidthCm !== undefined
      ? convertDimensionValue(String(defaultWidthCm), 'cm', unit0)
      : ''
  })
  const [hasFeedingWindow, setHasFeedingWindow] = useState(defaultHasFeedingWindow)
  const [quantity, setQuantity] = useState(1)
  const [submitting, setSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)
  const [cartMessage, setCartMessage] = useState<string | null>(null)
  const { addItem, openCart } = useCart()

  // Controlled mode: the parent owns unit + dimensions.
  const unit = controlledUnit ?? internalUnit
  const length = controlledLength ?? internalLength
  const width = controlledWidth ?? internalWidth

  const setUnitValue = (next: DimensionUnit) => {
    if (onUnitChange) onUnitChange(next)
    else setInternalUnit(next)
  }
  const setLengthValue = (value: string) => {
    if (onLengthChange) onLengthChange(value)
    else setInternalLength(value)
  }
  const setWidthValue = (value: string) => {
    if (onWidthChange) onWidthChange(value)
    else setInternalWidth(value)
  }

  const lengthValue = parseDimension(length)
  const widthValue = parseDimension(width)

  // Deep link from a brand/size guide (?length=&width=&unit=&window=):
  // prefill the size and feeding-window choice the guide links to.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const paramUnit = params.get('unit')
    const paramLength = params.get('length')
    const paramWidth = params.get('width')
    const paramWindow = params.get('window')
    if (paramUnit === 'in' || paramUnit === 'cm' || paramUnit === 'mm') setUnitValue(paramUnit)
    if (paramLength !== null && paramLength !== '') setLengthValue(sanitizeDimensionInput(paramLength))
    if (paramWidth !== null && paramWidth !== '') setWidthValue(sanitizeDimensionInput(paramWidth))
    if (paramWindow === '1') setHasFeedingWindow(true)
    else if (paramWindow === '0') setHasFeedingWindow(false)
  }, [])

  // Re-apply ?window= when the URL changes without a remount (browser
  // back/forward, or a client-side navigation to another version link):
  // the checkbox and the price follow the link that was clicked, even on
  // a re-click. Only the window choice is re-applied here — dimensions
  // stay under the shared size state and are never reset by this.
  useEffect(() => {
    const syncWindowParam = () => {
      const paramWindow = new URLSearchParams(window.location.search).get('window')
      if (paramWindow === '1') setHasFeedingWindow(true)
      else if (paramWindow === '0') setHasFeedingWindow(false)
    }
    window.addEventListener('popstate', syncWindowParam)
    return () => window.removeEventListener('popstate', syncWindowParam)
  }, [])

  // Visitor default unit (uncontrolled mode only — the parent owns the
  // unit in controlled mode). Applied once, after the geo lookup
  // resolves: US visitors keep inches, everyone else gets millimetres.
  // A stored preference or a manual pick always wins, and a deep-link
  // unit in the URL wins over geo. The geo default is never saved as a
  // preference, so travelling to another country picks up the new one.
  const visitor = useVisitorDefaults(controlledUnit === undefined)
  const geoAppliedRef = useRef(false)
  const unitChosenRef = useRef(false)
  useEffect(() => {
    if (!visitor.ready || geoAppliedRef.current || unitChosenRef.current) return
    if (controlledUnit !== undefined) return
    // A stored unit already owns the initial state (lazy initializer
    // above) — the geo default must never overwrite it.
    if (loadStoredUnit()) return
    if (new URLSearchParams(window.location.search).get('unit')) return
    geoAppliedRef.current = true
    if (visitor.unit === unit) return
    setLengthValue(convertDimensionValue(length, unit, visitor.unit))
    setWidthValue(convertDimensionValue(width, unit, visitor.unit))
    setUnitValue(visitor.unit)
  }, [visitor.ready, visitor.unit, unit, length, width, controlledUnit])

  const quote = useMemo(
    () =>
      calculateMeshLidQuote({
        length: lengthValue,
        width: widthValue,
        unit,
        hasFeedingWindow,
      }),
    [lengthValue, widthValue, unit, hasFeedingWindow],
  )

  const unitPriceCents = quote.valid ? quote.baseCents + quote.feedingWindowCents : 0

  // Prices are converted from the USD quote with the current currency's
  // rates and rounded per unit — the same rounding the server applies —
  // so the displayed total always equals the charged total.
  const { currency, convertCents, formatCents, formatConverted } = useCurrency()

  // The add-to-cart confirmation clears as soon as the spec changes,
  // so a stale "Added to cart" never follows a different size.
  useEffect(() => {
    setCartMessage(null)
  }, [length, width, unit, hasFeedingWindow, quantity])
  const formattedBasePrice = quote.valid ? formatCents(quote.baseCents) : null
  const formattedUnitPrice = quote.valid ? formatCents(unitPriceCents) : null
  const formattedTotal = quote.valid
    ? formatConverted(convertCents(unitPriceCents) * quantity)
    : null
  const formattedWindowSurcharge = formatCents(FEEDING_WINDOW_CENTS)

  // No dimensions typed yet (as opposed to dimensions typed but
  // invalid): the empty state shows a neutral prompt, never an error.
  const dimensionsEmpty = length.trim() === '' || width.trim() === ''

  const canSubmit = quote.valid && !submitting

  function handleUnitChange(next: DimensionUnit) {
    if (next === unit) return
    unitChosenRef.current = true
    setLengthValue(convertDimensionValue(length, unit, next))
    setWidthValue(convertDimensionValue(width, unit, next))
    setUnitValue(next)
    saveUnitPreference(next)
  }

  // Follow a manual currency switch with the unit (USD -> in, every
  // other currency -> mm), converting the dimensions so the physical
  // size never changes. Controlled mode: the parent section owns the
  // unit and runs its own sync, so this box stays out of it.
  useCurrencyUnitSync(controlledUnit === undefined ? handleUnitChange : () => {})

  function handleQuantityChange(next: number) {
    setQuantity(Math.min(20, Math.max(1, next)))
  }

  function handleAddToCart() {
    if (dimensionsEmpty) {
      setCartMessage('Enter your tank’s length and width above first.')
      return
    }
    if (!quote.valid) {
      setCartMessage(quote.errorMessage ?? 'Please enter valid dimensions for length and width.')
      return
    }
    const result = addItem(
      {
        length: lengthValue,
        width: widthValue,
        unit,
        hasFeedingWindow,
        quantity,
      },
      currency,
    )
    if (result.added) {
      setCartMessage(null)
      openCart()
    } else {
      setCartMessage(result.error ?? 'Could not add this lid to the cart.')
    }
  }

  async function handleCheckout() {
    if (!quote.valid) return
    setSubmitting(true)
    setCheckoutError(null)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ length: lengthValue, width: widthValue, unit, hasFeedingWindow, quantity, currency }),
      })
      const data = (await response.json()) as CheckoutResponse
      if (response.ok && data.url) {
        window.location.href = data.url
        return
      }
      setCheckoutError(
        data.error ?? 'Checkout could not be started. Please try again.',
      )
    } catch {
      setCheckoutError('Checkout could not be started. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div id="order-calculator" className="scroll-mt-24 rounded-2xl border border-border bg-card p-5 sm:p-6">
      <h2 className="text-2xl font-extrabold tracking-tight">Build your lid</h2>

      {!hideDimensionInputs ? (
        <>
          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-muted-foreground">Unit</legend>
            <div className="mt-2 inline-flex rounded-lg border border-border p-0.5">
              {UNITS.map((u) => (
                <button
                  key={u}
                  type="button"
                  onClick={() => handleUnitChange(u)}
                  aria-pressed={unit === u}
                  className={`min-h-9 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    unit === u
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {UNIT_LABELS[u]}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="mt-4 grid grid-cols-2 gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-muted-foreground">Length ({UNIT_LABELS[unit]})</span>
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder={PLACEHOLDERS[unit].length}
                value={length}
                onChange={(event) => setLengthValue(sanitizeDimensionInput(event.target.value))}
                onBlur={(event) => {
                  const value = event.target.value
                  if (value.endsWith('.')) setLengthValue(value.slice(0, -1))
                }}
                className="min-h-11 rounded-lg border border-border bg-background px-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-sm font-medium text-muted-foreground">Width ({UNIT_LABELS[unit]})</span>
              <input
                type="text"
                inputMode="decimal"
                autoComplete="off"
                placeholder={PLACEHOLDERS[unit].width}
                value={width}
                onChange={(event) => setWidthValue(sanitizeDimensionInput(event.target.value))}
                onBlur={(event) => {
                  const value = event.target.value
                  if (value.endsWith('.')) setWidthValue(value.slice(0, -1))
                }}
                className="min-h-11 rounded-lg border border-border bg-background px-3 text-base font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              />
            </label>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
            Measure the outer dimensions of your tank. We make your lid slightly larger than your
            measurements to ensure full coverage — never smaller.
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            Sides can be swapped — we use the longer and shorter of the two. Valid range: 15×15 cm to 200×60 cm.
          </p>
        </>
      ) : null}

      <label className="mt-4 flex cursor-pointer items-center gap-3 rounded-lg border border-border bg-background px-4 py-3">
        <input
          type="checkbox"
          checked={hasFeedingWindow}
          onChange={(event) => setHasFeedingWindow(event.target.checked)}
          className="size-4 accent-[var(--primary)]"
        />
        <span className="font-medium">Feeding window</span>
        <span className="ml-auto text-sm font-semibold text-primary-text">+{formattedWindowSurcharge}</span>
      </label>

      <div className="mt-4 flex items-center justify-between gap-4">
        <span className="text-sm font-medium text-muted-foreground">Quantity</span>
        <div className="inline-flex items-center rounded-lg border border-border">
          <button
            type="button"
            onClick={() => handleQuantityChange(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Decrease quantity"
            className="inline-flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Minus className="size-4" aria-hidden="true" />
          </button>
          <span aria-live="polite" className="w-8 text-center text-base font-bold">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => handleQuantityChange(quantity + 1)}
            disabled={quantity >= 20}
            aria-label="Increase quantity"
            className="inline-flex size-9 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
          >
            <Plus className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {quote.valid ? (
        <dl className="mt-5 space-y-2 rounded-lg border border-border bg-background p-4 text-sm">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Lid size</dt>
            <dd className="font-semibold">
              {formatLidSize(quote.longMm, quote.shortMm, unit)}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Lid</dt>
            <dd className="font-semibold">{formattedBasePrice}</dd>
          </div>
          {hasFeedingWindow ? (
            <div className="flex justify-between gap-4">
              <dt className="text-muted-foreground">Feeding window</dt>
              <dd className="font-semibold">+{formattedWindowSurcharge}</dd>
            </div>
          ) : null}
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Unit price</dt>
            <dd className="font-semibold">{formattedUnitPrice}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="flex items-center gap-1.5 text-muted-foreground">
              <Truck className="size-3.5" aria-hidden="true" />
              Free Worldwide Shipping
            </dt>
            <dd className="font-semibold">Free</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Quantity</dt>
            <dd className="font-semibold">× {quantity}</dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-2">
            <dt className="text-muted-foreground">Total</dt>
            <dd className="text-lg font-extrabold">{formattedTotal}</dd>
          </div>
        </dl>
      ) : quote.errorCode === 'OVERSIZE' ? (
        <div className="mt-5 rounded-lg border border-border bg-secondary p-4 text-sm leading-relaxed">
          Sizes above 200 × 60 cm are beyond our standard range and need a custom quote.{' '}
          <a
            href={`mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent('Custom oversize mesh lid quote')}`}
            className="font-semibold underline underline-offset-4"
          >
            Contact us
          </a>{' '}
          for an oversize custom order, or{' '}
          <Link href="/about" className="font-semibold underline underline-offset-4">
            learn more about us
          </Link>
          .
        </div>
      ) : dimensionsEmpty ? (
        <p className="mt-5 rounded-lg border border-border bg-secondary p-4 text-sm leading-relaxed text-muted-foreground">
          Enter your tank&apos;s length and width above to see your lid size and price.
        </p>
      ) : (
        <p role="alert" className="mt-5 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
          Please enter positive dimensions for length and width.
        </p>
      )}

      {checkoutError ? (
        <p role="alert" className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
          {checkoutError}
        </p>
      ) : null}

      {cartMessage ? (
        <p role="alert" className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm font-medium text-destructive">
          {cartMessage}
        </p>
      ) : null}

      <button
        type="button"
        onClick={handleCheckout}
        disabled={!canSubmit}
        className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        {submitting ? 'Redirecting to Stripe…' : 'Proceed to Checkout'}
      </button>
      <button
        type="button"
        onClick={handleAddToCart}
        className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-primary px-5 py-3 font-semibold text-primary-text transition-colors hover:bg-accent/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        Add to Cart
      </button>
    </div>
  )
}
