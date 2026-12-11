'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  Check,
  Copy,
  Mail,
  PackageSearch,
  RefreshCw,
  Ruler,
  Truck,
  User,
} from 'lucide-react'

import { INQUIRY_EMAIL } from '@/lib/checkout-config'
import { formatMoney } from '@/lib/currency'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

interface OrderSpecs {
  lengthInput: string | null
  widthInput: string | null
  unit: string | null
  longMm: string | null
  shortMm: string | null
  perimeterMm: string | null
  hasFeedingWindow: boolean
  baseCents: string | null
  feedingWindowCents: string | null
  totalCents: string | null
  quantity: string | null
  currency: string | null
  unitAmountCents: string | null
}

interface OrderShipping {
  city: string | null
  state: string | null
  postalCode: string | null
  country: string | null
}

interface OrderItem {
  longMm: number
  shortMm: number
  hasFeedingWindow: boolean
  quantity: number
  // Converted per-unit amount in the charge currency's smallest unit.
  unitMinor: number
}

interface OrderApiResponse {
  sessionId: string
  status: string | null
  paymentStatus: string | null
  amountTotalCents: number | null
  currency: string | null
  createdAt: number | null
  customerName: string | null
  customerEmail: string | null
  shipping: OrderShipping | null
  // Present only for multi-item checkout sessions (decoded from the
  // compact metadata.items value); single-item orders use specs.
  items?: OrderItem[]
  itemCount?: number
  specs: OrderSpecs
}

interface ApiErrorResponse {
  error?: string
  errorCode?: string
}

type LookupState =
  | { phase: 'idle' }
  | { phase: 'loading'; sessionId: string }
  | { phase: 'error'; sessionId: string | null; message: string }
  | { phase: 'success'; order: OrderApiResponse }

const SESSION_ID_PATTERN = /^cs_[a-zA-Z0-9_]+$/

// Amounts are formatted in the session's charge currency (the USD
// quote is converted server-side at checkout; older USD-only sessions
// have no currency stored and fall back to USD).
function formatAmount(cents: number | null, currency: string | null): string {
  if (cents === null) return '—'
  return formatMoney(cents, currency ?? 'USD')
}

function formatOrderDate(seconds: number | null): string {
  if (seconds === null) return '—'
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(seconds * 1000))
}

function paymentBadge(paymentStatus: string | null): { label: string; className: string } {
  switch (paymentStatus) {
    case 'paid':
      return {
        label: 'Paid',
        className: 'bg-secondary text-secondary-foreground',
      }
    case 'no_payment_required':
      return {
        label: 'No payment required',
        className: 'bg-secondary text-secondary-foreground',
      }
    case 'unpaid':
      return {
        label: 'Unpaid',
        className: 'bg-destructive/10 text-destructive',
      }
    default:
      return {
        label: 'Pending',
        className: 'bg-secondary text-secondary-foreground',
      }
  }
}

function formatShipping(shipping: OrderShipping | null): string {
  if (!shipping) return '—'
  const parts = [
    [shipping.city, shipping.state].filter(Boolean).join(', '),
    shipping.postalCode,
    shipping.country,
  ].filter(Boolean)
  return parts.length > 0 ? parts.join(' · ') : '—'
}

function formatDimensions(specs: OrderSpecs): { mm: string; cm: string } {
  const longMm = specs.longMm !== null ? Number(specs.longMm) : null
  const shortMm = specs.shortMm !== null ? Number(specs.shortMm) : null
  if (longMm === null || shortMm === null || !Number.isFinite(longMm) || !Number.isFinite(shortMm)) {
    return { mm: '—', cm: '—' }
  }
  return {
    mm: `${longMm} × ${shortMm} mm`,
    cm: `${(longMm / 10).toFixed(1)} × ${(shortMm / 10).toFixed(1)} cm`,
  }
}

export function OrderStatusView() {
  const [state, setState] = useState<LookupState>({ phase: 'idle' })
  const [lookupInput, setLookupInput] = useState('')
  const [lookupError, setLookupError] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const autoLookedUp = useRef(false)

  const lookup = useCallback(async (sessionId: string) => {
    setState({ phase: 'loading', sessionId })
    try {
      const response = await fetch(
        `/api/order?session_id=${encodeURIComponent(sessionId)}`,
      )
      const data = await response.json()
      if (!response.ok) {
        const error = data as ApiErrorResponse
        setState({
          phase: 'error',
          sessionId,
          message:
            error.error ??
            'This order could not be retrieved. Please check the ID and try again.',
        })
        return
      }
      setState({ phase: 'success', order: data as OrderApiResponse })
    } catch {
      setState({
        phase: 'error',
        sessionId,
        message: 'Could not reach the order service. Please try again.',
      })
    }
  }, [])

  useEffect(() => {
    if (autoLookedUp.current) return
    autoLookedUp.current = true
    const sessionId = new URLSearchParams(window.location.search).get('session_id')
    if (sessionId && SESSION_ID_PATTERN.test(sessionId)) {
      void lookup(sessionId)
    }
  }, [lookup])

  function handleLookupSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const sessionId = lookupInput.trim()
    if (!sessionId.startsWith('cs_')) {
      setLookupError('Order IDs start with “cs_”. Copy the full ID from your checkout confirmation.')
      return
    }
    if (!SESSION_ID_PATTERN.test(sessionId)) {
      setLookupError('That does not look like a valid order ID. Please check and try again.')
      return
    }
    setLookupError(null)
    window.history.replaceState(null, '', `/order?session_id=${encodeURIComponent(sessionId)}`)
    void lookup(sessionId)
  }

  function resetToForm() {
    setLookupInput('')
    setLookupError(null)
    window.history.replaceState(null, '', '/order')
    setState({ phase: 'idle' })
  }

  async function handleCopy(sessionId: string) {
    try {
      await navigator.clipboard.writeText(sessionId)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const loading = state.phase === 'loading'
  const order = state.phase === 'success' ? state.order : null

  return (
    <>
      <SiteHeader />
      <main>
        <div className="mx-auto max-w-3xl px-5 py-12 md:py-20">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Order Status</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl">
            {order ? 'Thank you for your order.' : 'Check your order status.'}
          </h1>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            {order
              ? 'Your custom mesh lid is confirmed. Save the order ID below so you can look up your order again at any time.'
              : 'Paste the order ID from your checkout confirmation (it starts with “cs_”) to see the latest status.'}
          </p>

          {loading ? (
            <div
              role="status"
              aria-live="polite"
              className="mt-10 flex flex-col items-center gap-4 rounded-2xl border border-border bg-card p-10 text-center"
            >
              <RefreshCw className="size-6 animate-spin text-primary-text" aria-hidden="true" />
              <p className="text-muted-foreground">Looking up your order…</p>
            </div>
          ) : null}

          {!loading && state.phase === 'error' ? (
            <div role="alert" className="mt-10 flex flex-col items-start gap-4 rounded-2xl border border-destructive/30 bg-destructive/10 p-6">
              <p className="font-semibold text-destructive">We couldn’t find that order</p>
              <p className="leading-relaxed text-destructive">{state.message}</p>
              <div className="flex flex-wrap gap-3">
                {state.sessionId ? (
                  <button
                    type="button"
                    onClick={() => void lookup(state.sessionId as string)}
                    className="inline-flex min-h-10 items-center gap-2 rounded-full border border-destructive/40 px-4 py-2 text-sm font-semibold text-destructive transition-opacity hover:opacity-80"
                  >
                    <RefreshCw className="size-4" aria-hidden="true" />
                    Try again
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={resetToForm}
                  className="inline-flex min-h-10 items-center rounded-full border border-border px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80"
                >
                  Look up another order
                </button>
                <a
                  href={`mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent('Order status help')}`}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold transition-opacity hover:opacity-80"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Contact support
                </a>
              </div>
            </div>
          ) : null}

          {!loading && state.phase === 'idle' ? (
            <form onSubmit={handleLookupSubmit} className="mt-10 flex flex-col gap-4 rounded-2xl border border-border bg-card p-6">
              <label className="flex flex-col gap-1.5">
                <span className="text-sm font-medium text-muted-foreground">Order ID</span>
                <input
                  type="text"
                  value={lookupInput}
                  onChange={(event) => setLookupInput(event.target.value)}
                  placeholder="cs_..."
                  autoComplete="off"
                  className="min-h-11 rounded-lg border border-border bg-background px-3 font-mono text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              </label>
              {lookupError ? (
                <p role="alert" className="text-sm font-medium text-destructive">{lookupError}</p>
              ) : null}
              <button
                type="submit"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                <PackageSearch className="size-4" aria-hidden="true" />
                Look Up Order
              </button>
            </form>
          ) : null}

          {!loading && order ? (
            <div className="mt-10 flex flex-col gap-6">
              <section className="rounded-2xl border border-border bg-card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${paymentBadge(order.paymentStatus).className}`}>
                    <Check className="size-3.5" aria-hidden="true" />
                    {paymentBadge(order.paymentStatus).label}
                  </span>
                  <p className="text-sm text-muted-foreground">
                    Placed {formatOrderDate(order.createdAt)}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-sm font-medium text-muted-foreground">Order ID</span>
                  <code className="rounded-md bg-secondary px-2 py-1 font-mono text-sm">{order.sessionId}</code>
                  <button
                    type="button"
                    onClick={() => void handleCopy(order.sessionId)}
                    className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-border px-2.5 text-xs font-semibold transition-opacity hover:opacity-80"
                  >
                    {copied ? (
                      <>
                        <Check className="size-3.5" aria-hidden="true" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="size-3.5" aria-hidden="true" />
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <Ruler className="size-5 text-primary-text" aria-hidden="true" />
                  {order.items ? 'Your custom lids' : 'Your custom lid'}
                </h2>
                {order.items ? (
                  <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
                    {order.items.map((item, index) => (
                      <li key={index} className="py-3">
                        <div className="flex justify-between gap-4">
                          <span className="text-muted-foreground">
                            {item.longMm} × {item.shortMm} mm
                            {item.hasFeedingWindow ? ' · with feeding window' : ' · no feeding window'}
                          </span>
                          <span className="shrink-0 font-semibold">
                            {formatAmount(item.unitMinor * item.quantity, order.currency)}
                          </span>
                        </div>
                        <div className="mt-1 flex justify-between gap-4 text-muted-foreground">
                          <span>
                            {formatAmount(item.unitMinor, order.currency)} each
                          </span>
                          <span>× {item.quantity}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Dimensions (mm)</dt>
                    <dd className="text-right font-semibold">{formatDimensions(order.specs).mm}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Dimensions (cm)</dt>
                    <dd className="text-right font-semibold">{formatDimensions(order.specs).cm}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Perimeter</dt>
                    <dd className="text-right font-semibold">
                      {order.specs.perimeterMm !== null ? `${order.specs.perimeterMm} mm` : '—'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Feeding window</dt>
                    <dd className="text-right font-semibold">
                      {order.specs.hasFeedingWindow ? 'Included' : 'No'}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Quantity</dt>
                    <dd className="text-right font-semibold">{order.specs.quantity ?? '—'}</dd>
                  </div>
                </dl>
                )}
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="text-xl font-bold">Payment summary</h2>
                <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">
                      {order.items ? `Custom mesh lids (${order.items.length} items)` : 'Custom mesh lid'}
                    </dt>
                    <dd className="text-right font-semibold">
                      {order.items
                        ? formatAmount(order.amountTotalCents, order.currency)
                        : formatAmount(
                            order.specs.unitAmountCents !== null
                              ? Number(order.specs.unitAmountCents)
                              : order.specs.totalCents !== null
                                ? Number(order.specs.totalCents)
                                : order.amountTotalCents,
                            order.specs.currency ?? order.currency,
                          )}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="flex items-center gap-1.5 text-muted-foreground">
                      <Truck className="size-4" aria-hidden="true" />
                      Shipping
                    </dt>
                    <dd className="text-right font-semibold">{formatAmount(0, order.specs.currency ?? order.currency)}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-bold">Total paid</dt>
                    <dd className="text-right text-lg font-extrabold">{formatAmount(order.amountTotalCents, order.currency)}</dd>
                  </div>
                </dl>
              </section>

              <section className="rounded-2xl border border-border bg-card p-6">
                <h2 className="flex items-center gap-2 text-xl font-bold">
                  <User className="size-5 text-primary-text" aria-hidden="true" />
                  Customer &amp; shipping
                </h2>
                <dl className="mt-4 divide-y divide-border border-y border-border text-sm">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Name</dt>
                    <dd className="text-right font-semibold">{order.customerName ?? '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Email</dt>
                    <dd className="text-right font-semibold">{order.customerEmail ?? '—'}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted-foreground">Ships to</dt>
                    <dd className="text-right font-semibold">{formatShipping(order.shipping)}</dd>
                  </div>
                </dl>
              </section>

              <section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-secondary p-6">
                <Link
                  href="/products/magnetic-aquarium-mesh-lid"
                  className="inline-flex min-h-11 items-center rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  Order Another Lid
                </Link>
                <a
                  href={`mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent('Order status help')}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-background px-5 py-3 font-semibold transition-opacity hover:opacity-80"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  Need Help?
                </a>
              </section>

              <button
                type="button"
                onClick={resetToForm}
                className="self-center text-sm font-semibold text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
              >
                Look up another order
              </button>
            </div>
          ) : null}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
