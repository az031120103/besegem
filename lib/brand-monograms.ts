// Placeholder monograms for the brand list.
//
// The official brand logos are registered trademarks and this repo has no
// licensed artwork for them, so they must not be hotlinked from external
// sites and must not be faked as official marks. Each brand instead gets a
// uniform letter tile (monogram) rendered by components/brand-logo.tsx.
// When official SVG artwork is available, swap the values in this map for
// the real marks through the same BrandLogo interface — callers do not
// change.
//
// Short forms: ADA / UNS / WB / RS / IM / AO are the brands' usual
// abbreviations; Landen, Oase and Dennerle are single-word names, so they
// use a single initial.

import type { BrandSlug } from './rimless-tanks'

export const BRAND_MONOGRAMS: Readonly<Record<BrandSlug, string>> = {
  ada: 'ADA',
  uns: 'UNS',
  waterbox: 'WB',
  'red-sea': 'RS',
  landen: 'L',
  'innovative-marine': 'IM',
  oase: 'O',
  dennerle: 'D',
  'aqua-one': 'AO',
}
