// Uniform letter-tile logo for brand list cards.
//
// This is a placeholder monogram, NOT the brand's official trademark logo:
// the repo has no licensed brand artwork, so no external image is hotlinked
// and no official mark is faked. The tile is a fixed 48×48 rounded square
// with the brand's short form (see lib/brand-monograms.ts); when official
// SVG artwork is available, replace the artwork inside this component
// through the same <BrandLogo slug> interface — callers do not change.
//
// The tile is decorative: the brand's full name is always rendered as text
// right next to it, so the SVG is aria-hidden.

import type { BrandSlug } from '@/lib/rimless-tanks'
import { BRAND_MONOGRAMS } from '@/lib/brand-monograms'

interface BrandLogoProps {
  slug: BrandSlug
  className?: string
}

export function BrandLogo({ slug, className = 'h-12 w-12 shrink-0' }: BrandLogoProps) {
  const monogram = BRAND_MONOGRAMS[slug]
  const fontSize = monogram.length <= 1 ? 24 : monogram.length === 2 ? 18 : 14
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className={className}>
      <rect width="48" height="48" rx="12" fill="#222222" />
      <text
        x="24"
        y="25"
        textAnchor="middle"
        dominantBaseline="central"
        fontFamily="Arial, Helvetica, sans-serif"
        fontSize={fontSize}
        fontWeight="800"
        letterSpacing="0.5"
        fill="#ffffff"
      >
        {monogram}
      </text>
    </svg>
  )
}
