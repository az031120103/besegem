'use client'

import { useId, useMemo, useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import type { LidVersion } from '@/lib/checkout-config'
import type { DimensionUnit } from '@/lib/pricing'

export interface LidCtaCardProps {
  contextLabel: string
  dimensionsLabel?: string
  defaultVersion?: LidVersion
  // Typical footprint of the guide this card sits on, in centimetres.
  // Carried to the product page so the order box opens prefilled.
  presetLengthCm?: number
  presetWidthCm?: number
  presetUnit?: DimensionUnit
}

interface VersionOption {
  value: LidVersion
  label: string
  description: string
}

const VERSION_OPTIONS: readonly VersionOption[] = [
  {
    value: 'feeding-window',
    label: 'With Feeding Window',
    description: 'Feed and dose without lifting the lid.',
  },
  {
    value: 'classic',
    label: 'Classic (No Window)',
    description: 'One continuous sheet of mesh.',
  },
]

const primaryLinkClass = cn(
  buttonVariants({ variant: 'default' }),
  'h-auto min-h-12 w-full gap-2 rounded-xl px-5 py-3 text-base font-semibold whitespace-normal',
)

// At most 2 decimals, trailing zeros trimmed ("60.96", "24", "609.6").
function formatTwoDecimals(value: number): string {
  return String(Math.round(value * 100) / 100)
}

export function LidCtaCard({
  contextLabel,
  dimensionsLabel,
  defaultVersion = 'feeding-window',
  presetLengthCm,
  presetWidthCm,
  presetUnit = 'cm',
}: LidCtaCardProps) {
  const baseId = useId()
  const [version, setVersion] = useState<LidVersion>(defaultVersion)

  // The chosen version and preset size travel to the product page, where the
  // order box reads them from the URL (?length=&width=&unit=&window=).
  const orderHref = useMemo(() => {
    const params = new URLSearchParams()
    if (presetLengthCm !== undefined && presetWidthCm !== undefined) {
      const length =
        presetUnit === 'in'
          ? presetLengthCm / 2.54
          : presetUnit === 'mm'
            ? presetLengthCm * 10
            : presetLengthCm
      const width =
        presetUnit === 'in'
          ? presetWidthCm / 2.54
          : presetUnit === 'mm'
            ? presetWidthCm * 10
            : presetWidthCm
      params.set('length', formatTwoDecimals(length))
      params.set('width', formatTwoDecimals(width))
      params.set('unit', presetUnit)
    }
    params.set('window', version === 'feeding-window' ? '1' : '0')
    const query = params.toString()
    return `/products/magnetic-aquarium-mesh-lid${query ? `?${query}` : ''}#order-calculator`
  }, [version, presetLengthCm, presetWidthCm, presetUnit])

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

      <a href={orderHref} className={primaryLinkClass}>
        Order Custom Lid
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </a>
    </section>
  )
}
