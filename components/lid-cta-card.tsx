'use client'

import { useId, useState } from 'react'
import { ArrowUpRight, Check, Mail, ShoppingCart } from 'lucide-react'
import { Button, buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { AMAZON_CLASSIC_URL, AMAZON_FEEDING_WINDOW_URL } from '@/lib/links'
import {
  buildWorldwideInquiryMailto,
  isStripeCheckoutEnabled,
  type LidVersion,
} from '@/lib/checkout-config'

export interface LidCtaCardProps {
  contextLabel: string
  dimensionsLabel?: string
  defaultVersion?: LidVersion
}

interface VersionOption {
  value: LidVersion
  label: string
  description: string
  amazonUrl: string
}

const VERSION_OPTIONS: readonly VersionOption[] = [
  {
    value: 'feeding-window',
    label: 'With Feeding Window',
    description: 'Feed and dose without lifting the lid.',
    amazonUrl: AMAZON_FEEDING_WINDOW_URL,
  },
  {
    value: 'classic',
    label: 'Classic (No Window)',
    description: 'One continuous sheet of mesh.',
    amazonUrl: AMAZON_CLASSIC_URL,
  },
]

const primaryLinkClass = cn(
  buttonVariants({ variant: 'default' }),
  'h-auto min-h-12 w-full gap-2 rounded-xl px-5 py-3 text-base font-semibold whitespace-normal',
)

const secondaryLinkClass = cn(
  buttonVariants({ variant: 'outline' }),
  'h-auto min-h-12 w-full gap-2 rounded-xl border-foreground px-5 py-3 text-base font-semibold whitespace-normal',
)

export function LidCtaCard({ contextLabel, dimensionsLabel, defaultVersion = 'feeding-window' }: LidCtaCardProps) {
  const baseId = useId()
  const [version, setVersion] = useState<LidVersion>(defaultVersion)

  const selected = VERSION_OPTIONS.find((option) => option.value === version) ?? VERSION_OPTIONS[0]
  const inquiryHref = buildWorldwideInquiryMailto({ label: contextLabel, dimensions: dimensionsLabel, version })

  return (
    <section
      aria-labelledby={`${baseId}-title`}
      className="flex flex-col gap-6 rounded-3xl border border-border bg-card p-6 text-card-foreground md:p-8"
    >
      <div className="flex flex-col gap-2">
        <p className="text-sm font-semibold text-primary-text">DIY MAGNETIC MESH LID</p>
        <h3 id={`${baseId}-title`} className="text-2xl font-semibold tracking-tight text-balance">
          {`Get a cut-to-fit lid for your ${contextLabel}`}
        </h3>
        {dimensionsLabel ? (
          <p className="font-mono text-sm text-muted-foreground">{dimensionsLabel}</p>
        ) : null}
      </div>

      <fieldset className="flex flex-col gap-3">
        <legend className="mb-3 text-sm font-semibold">Choose a version</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {VERSION_OPTIONS.map((option) => {
            const active = option.value === version
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setVersion(option.value)}
                className={cn(
                  'flex flex-col items-start gap-1 rounded-xl border p-4 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50',
                  active ? 'border-primary-text bg-secondary' : 'border-border bg-background hover:bg-secondary',
                )}
              >
                <span className="flex items-center gap-2 font-semibold">
                  <span
                    className={cn(
                      'flex size-5 shrink-0 items-center justify-center rounded-full border',
                      active ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
                    )}
                    aria-hidden="true"
                  >
                    {active ? <Check className="size-3" /> : null}
                  </span>
                  {option.label}
                </span>
                <span className="text-sm leading-relaxed text-muted-foreground">{option.description}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {isStripeCheckoutEnabled ? (
        <DirectCheckoutActions amazonUrl={selected.amazonUrl} />
      ) : (
        <div className="flex flex-col gap-3">
          <a href={selected.amazonUrl} target="_blank" rel="noopener noreferrer" className={primaryLinkClass}>
            Buy on Amazon (US)
            <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
          <a href={inquiryHref} className={secondaryLinkClass}>
            <Mail className="size-4 shrink-0" aria-hidden="true" />
            Order Worldwide (Email Inquiry)
          </a>
          <p className="text-sm leading-relaxed text-muted-foreground text-pretty">
            US buyers order on Amazon. Buyers in the UK, Canada, Australia, Europe and worldwide can email us to order
            with direct shipping.
          </p>
        </div>
      )}
    </section>
  )
}

function DirectCheckoutActions({ amazonUrl }: { amazonUrl: string }) {
  return (
    <div className="flex flex-col gap-3">
      <Button
        type="button"
        disabled
        className="h-auto min-h-12 w-full gap-2 rounded-xl px-5 py-3 text-base font-semibold"
      >
        <ShoppingCart className="size-4 shrink-0" aria-hidden="true" />
        Buy Direct (Checkout coming soon)
      </Button>
      <a href={amazonUrl} target="_blank" rel="noopener noreferrer" className={secondaryLinkClass}>
        Buy on Amazon (US)
        <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    </div>
  )
}
