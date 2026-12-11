'use client'

import { useCurrency } from '@/components/currency-provider'

// Renders a static USD price (in cents) in the visitor's currency.
// For server-rendered marketing prices that live outside the order box.
export function ConvertedPrice({ usdCents, className }: { usdCents: number; className?: string }) {
  const { formatCents } = useCurrency()
  return <span className={className}>{formatCents(usdCents)}</span>
}
