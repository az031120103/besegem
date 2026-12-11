'use client'

import { useEffect, useState } from 'react'
import { Minus, Plus, ShoppingCart, Trash2, X } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { useCurrency } from '@/components/currency-provider'
import { cartItemUnitUsdCents } from '@/lib/cart'

interface CartCheckoutResponse {
  url?: string
  error?: string
}

// Right-side cart drawer, rendered by the CartProvider so any page can
// open it. Prices are always converted live from the USD quote in the
// *current* currency (same conversion as the rest of the site) — the
// currency snapshot stored on each line is a record only and never
// freezes a price. Checkout sends specs only (never amounts); the
// server re-prices every line.
export function CartDrawer() {
  const { items, isCartOpen, closeCart, updateQuantity, removeItem, clear } = useCart()
  const { currency, formatCents, formatConverted, convertCents } = useCurrency()
  const [submitting, setSubmitting] = useState(false)
  const [checkoutError, setCheckoutError] = useState<string | null>(null)

  // Close on Escape and lock body scroll while open.
  useEffect(() => {
    if (!isCartOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeCart()
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [isCartOpen, closeCart])

  const lines = items.map((item) => {
    const unitUsdCents = cartItemUnitUsdCents(item)
    const unitMinor = convertCents(unitUsdCents)
    return { item, unitMinor, lineMinor: unitMinor * item.quantity }
  })
  const totalMinor = lines.reduce((sum, line) => sum + line.lineMinor, 0)
  const count = items.reduce((sum, item) => sum + item.quantity, 0)

  async function handleCheckout() {
    if (items.length === 0 || submitting) return
    setSubmitting(true)
    setCheckoutError(null)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          items: items.map((item) => ({
            length: item.length,
            width: item.width,
            unit: item.unit,
            hasFeedingWindow: item.hasFeedingWindow,
            quantity: item.quantity,
          })),
          currency,
        }),
      })
      const data = (await response.json()) as CartCheckoutResponse
      if (response.ok && data.url) {
        window.location.href = data.url
        return
      }
      setCheckoutError(data.error ?? 'Checkout could not be started. Please try again.')
    } catch {
      setCheckoutError('Checkout could not be started. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div
      hidden={!isCartOpen}
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
    >
      <div
        className="absolute inset-0 bg-black/50"
        onClick={closeCart}
        aria-hidden="true"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-card text-card-foreground shadow-lg">
        <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold">
            <ShoppingCart className="size-5 text-primary-text" aria-hidden="true" />
            Your cart
            {count > 0 ? (
              <span className="text-sm font-medium text-muted-foreground">
                ({count} {count === 1 ? 'item' : 'items'})
              </span>
            ) : null}
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="inline-flex size-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-5 py-10 text-center">
            <ShoppingCart className="size-8 text-muted-foreground" aria-hidden="true" />
            <p className="font-semibold">Your cart is empty.</p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Build a custom lid for your tank and add it here.
            </p>
            <a
              href="/products/magnetic-aquarium-mesh-lid"
              onClick={closeCart}
              className="mt-1 inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Build your lid
            </a>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-border overflow-y-auto px-5">
              {lines.map(({ item, unitMinor, lineMinor }) => (
                <li key={item.id} className="py-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold">
                        Custom mesh lid · {item.length} × {item.width} {item.unit}
                      </p>
                      <p className="mt-0.5 text-sm text-muted-foreground">
                        {item.hasFeedingWindow ? 'With feeding window' : 'No feeding window'}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatCents(cartItemUnitUsdCents(item))} each
                      </p>
                    </div>
                    <p className="shrink-0 font-bold">{formatConverted(lineMinor)}</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-lg border border-border">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                      >
                        <Minus className="size-4" aria-hidden="true" />
                      </button>
                      <span aria-live="polite" className="w-8 text-center text-sm font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        disabled={item.quantity >= 20}
                        aria-label="Increase quantity"
                        className="inline-flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground disabled:opacity-40"
                      >
                        <Plus className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label="Remove item from cart"
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-muted-foreground transition-colors hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="border-t border-border px-5 py-4">
              <div className="flex justify-between gap-4 text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">Free</span>
              </div>
              <div className="mt-2 flex justify-between gap-4">
                <span className="font-bold">Total</span>
                <span className="text-lg font-extrabold">{formatConverted(totalMinor)}</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                Total in {currency}. Final amount is confirmed at checkout.
              </p>
              {checkoutError ? (
                <p
                  role="alert"
                  className="mt-3 rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-sm font-medium text-destructive"
                >
                  {checkoutError}
                </p>
              ) : null}
              <button
                type="button"
                onClick={() => void handleCheckout()}
                disabled={submitting}
                className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                {submitting ? 'Redirecting to Stripe…' : 'Proceed to Checkout'}
              </button>
              <button
                type="button"
                onClick={clear}
                className="mt-2 inline-flex min-h-9 w-full items-center justify-center text-sm font-semibold text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Clear cart
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
