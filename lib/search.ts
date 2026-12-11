import {
  BRAND_GUIDES,
  SIZE_GUIDES,
  type SizeGuide,
} from './rimless-tanks'

// Site-wide search over the existing brand / model / size data (no
// duplicate index: the same BRAND_GUIDES / SIZE_GUIDES modules the
// pages render from). Pure functions only — no React, no DOM — so the
// matching rules are unit-testable.

export type SearchResultKind = 'brand' | 'model' | 'size' | 'custom'

export interface SearchResult {
  kind: SearchResultKind
  title: string
  subtitle: string
  href: string
}

export interface DimensionQuery {
  length: number
  width: number
  // Unit suffix the user typed, if any ("60×30 cm"). Absent when the
  // pair is bare ("60×30") and the unit has to be inferred.
  unit?: 'cm' | 'mm' | 'in'
}

export interface VolumeQuery {
  value: number
  unit: 'gallon' | 'litre'
}

export const PRODUCT_PAGE_HREF = '/products/magnetic-aquarium-mesh-lid'
export const MAX_SEARCH_RESULTS = 12

// A dimension pair: "60×30", "60 x 30", "48*18", "600×300", "60×30 cm".
// The separator may be ×, x, X or *; an optional trailing unit is
// honoured when present. Numbers must be positive.
export function parseDimensionQuery(rawQuery: string): DimensionQuery | null {
  const match = rawQuery
    .trim()
    .match(/^(\d+(?:\.\d+)?)\s*[×xX*]\s*(\d+(?:\.\d+)?)(?:\s*(cm|mm|in))?$/)
  if (!match) return null
  const length = Number(match[1])
  const width = Number(match[2])
  if (!Number.isFinite(length) || !Number.isFinite(width) || length <= 0 || width <= 0) {
    return null
  }
  const unit = match[3] as DimensionQuery['unit'] | undefined
  return unit ? { length, width, unit } : { length, width }
}

// A volume: "20 gallon", "20gal", "60 L", "60L", "60 litres".
export function parseVolumeQuery(rawQuery: string): VolumeQuery | null {
  const match = rawQuery
    .trim()
    .toLowerCase()
    .match(/^(\d+(?:\.\d+)?)\s*(gallons?|gal|litres?|liters?|l)$/)
  if (!match) return null
  const value = Number(match[1])
  if (!Number.isFinite(value) || value <= 0) return null
  const unit: VolumeQuery['unit'] = match[2].startsWith('g') ? 'gallon' : 'litre'
  return { value, unit }
}

// Does the query pair match this size's footprint in any unit? The
// pair is tried as cm, as mm and as inches, in both orders (sides can
// be swapped), with a 0.6 cm tolerance that absorbs the 0.1 in
// rounding (0.254 cm) and float noise. Returns the unit it matched in,
// or null.
export function sizeMatchesDimensions(
  size: SizeGuide,
  query: DimensionQuery,
): 'cm' | 'mm' | 'in' | null {
  const longCm = size.typicalLengthCm
  const shortCm = size.typicalWidthCm
  const toleranceCm = 0.6
  const matches = (aCm: number, bCm: number): boolean =>
    (Math.abs(aCm - longCm) <= toleranceCm && Math.abs(bCm - shortCm) <= toleranceCm) ||
    (Math.abs(aCm - shortCm) <= toleranceCm && Math.abs(bCm - longCm) <= toleranceCm)
  if (matches(query.length, query.width)) return 'cm'
  if (matches(query.length / 10, query.width / 10)) return 'mm'
  if (matches(query.length * 2.54, query.width * 2.54)) return 'in'
  return null
}

// The volume a size guide's title states, if any: "10 Gallon Tank
// Lid" -> 10 gallons; "60 cm (60 L) Tank Lid" -> 60 litres. Titles
// without a volume (e.g. "30 cm Cube Tank Lid") return null.
export function sizeTitleVolume(size: SizeGuide): VolumeQuery | null {
  const gallonMatch = size.title.match(/(\d+(?:\.\d+)?)\s*Gallon/i)
  if (gallonMatch) return { value: Number(gallonMatch[1]), unit: 'gallon' }
  const litreMatch = size.title.match(/\((\d+(?:\.\d+)?)\s*L\)/)
  if (litreMatch) return { value: Number(litreMatch[1]), unit: 'litre' }
  return null
}

function sizeSubtitle(size: SizeGuide): string {
  return `${size.typicalLengthCm} × ${size.typicalWidthCm} cm · ${size.commonTanks[0] ?? ''}`.trim()
}

// Ranked site search. Order: exact dimension-matched sizes, volume
// matched sizes, brand names, model names (and model volumes), other
// size text matches (title / search terms / common tanks), then the
// "Build a custom lid" entry (deep-linked when the query parses as
// dimensions). Deduped by href + title, capped at MAX_SEARCH_RESULTS.
export function searchSite(rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase()
  if (!query) return []
  const results: SearchResult[] = []
  const push = (result: SearchResult): void => {
    if (!results.some((r) => r.href === result.href && r.title === result.title)) {
      results.push(result)
    }
  }

  const dims = parseDimensionQuery(query)
  const vol = parseVolumeQuery(query)

  // 1. Sizes whose footprint the dimension pair matches exactly.
  let matchedUnit: 'cm' | 'mm' | 'in' | null = null
  if (dims) {
    for (const size of SIZE_GUIDES) {
      const unit = sizeMatchesDimensions(size, dims)
      if (unit) {
        matchedUnit = matchedUnit ?? unit
        push({
          kind: 'size',
          title: size.title,
          subtitle: sizeSubtitle(size),
          href: `/sizes/${size.slug}`,
        })
      }
    }
  }

  // 2. Sizes whose title volume matches the volume query.
  if (vol) {
    for (const size of SIZE_GUIDES) {
      const volume = sizeTitleVolume(size)
      if (!volume || volume.unit !== vol.unit) continue
      const tolerance = vol.unit === 'gallon' ? 0.5 : 2
      if (Math.abs(volume.value - vol.value) <= tolerance) {
        push({
          kind: 'size',
          title: size.title,
          subtitle: sizeSubtitle(size),
          href: `/sizes/${size.slug}`,
        })
      }
    }
  }

  // 3. Brand names (substring, case-insensitive).
  for (const brand of BRAND_GUIDES) {
    if (brand.name.toLowerCase().includes(query)) {
      push({
        kind: 'brand',
        title: brand.name,
        subtitle: `Brand · ${brand.models.length} models`,
        href: `/brands/${brand.slug}`,
      })
    }
  }

  // 4. Model names (substring) and model volumes.
  for (const brand of BRAND_GUIDES) {
    for (const model of brand.models) {
      const nameHit = model.model.toLowerCase().includes(query)
      const volumeHit =
        vol !== null &&
        ((vol.unit === 'gallon' && Math.abs(model.gallons - vol.value) <= 1) ||
          (vol.unit === 'litre' && Math.abs(model.litres - vol.value) <= 5))
      if (nameHit || volumeHit) {
        push({
          kind: 'model',
          title: model.model,
          subtitle: `${brand.name} · ${model.lengthCm} × ${model.widthCm} cm · ${model.gallons} gal`,
          href: `/brands/${brand.slug}`,
        })
      }
    }
  }

  // 5. Other size text matches (title / search terms / common tanks).
  for (const size of SIZE_GUIDES) {
    const haystack = [size.title, ...size.searchTerms, ...size.commonTanks]
      .join(' ')
      .toLowerCase()
    if (haystack.includes(query)) {
      push({
        kind: 'size',
        title: size.title,
        subtitle: sizeSubtitle(size),
        href: `/sizes/${size.slug}`,
      })
    }
  }

  // 6. Custom-config entry: always present for a non-empty query. When
  // the query parses as dimensions it deep-links the configurator with
  // the typed size (unit: typed suffix, else the unit the pair matched
  // a size in, else cm); otherwise it links to the configurator plain.
  if (dims) {
    const unit = dims.unit ?? matchedUnit ?? 'cm'
    push({
      kind: 'custom',
      title: `Build a custom lid — ${dims.length} × ${dims.width} ${unit}`,
      subtitle: 'Custom size · Build your lid',
      href: `${PRODUCT_PAGE_HREF}?length=${dims.length}&width=${dims.width}&unit=${unit}`,
    })
  } else {
    push({
      kind: 'custom',
      title: 'Build a custom lid',
      subtitle: 'Any size up to 150 × 60 cm · Build your lid',
      href: PRODUCT_PAGE_HREF,
    })
  }

  return results.slice(0, MAX_SEARCH_RESULTS)
}

// Quick links shown while the search box is empty.
export const SEARCH_QUICK_LINKS: readonly SearchResult[] = [
  {
    kind: 'size',
    title: '10 Gallon Tank Lid',
    subtitle: '20 × 10 in · Popular',
    href: '/sizes/10-gallon',
  },
  {
    kind: 'size',
    title: '60 cm (60 L) Tank Lid',
    subtitle: '60 × 30 cm · Popular',
    href: '/sizes/60cm-60l',
  },
  {
    kind: 'brand',
    title: 'ADA',
    subtitle: 'Brand · 6 models',
    href: '/brands/ada',
  },
  {
    kind: 'brand',
    title: 'Waterbox Aquariums',
    subtitle: 'Brand · 3 models',
    href: '/brands/waterbox',
  },
  {
    kind: 'custom',
    title: 'Build a custom lid',
    subtitle: 'Any size up to 150 × 60 cm · Build your lid',
    href: PRODUCT_PAGE_HREF,
  },
]
