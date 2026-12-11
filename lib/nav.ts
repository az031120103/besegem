// Top navigation links and their route-matching rules. Pure functions
// only (no React, no DOM) so the matcher is unit-testable.
//
// Matching:
// - '/' (Explore lids) activates only on the homepage with no section
//   hash — the empty hash is part of its rule, so a section link wins
//   when the URL hash points at it.
// - '/brands', '/sizes', '/blog', '/products' activate on the index
//   page and any page below it ('/brands/*', ...).
// - Section links ('/#reviews', ...) activate on the homepage when the
//   URL hash points at that section.

export interface NavLink {
  href: string
  label: string
  // Path that activates this link, e.g. '/brands'.
  matchPath: string
  // True for the home link: it matches only its own path exactly.
  // Prefix links (brands/sizes/blog/products) match the path and
  // anything below it.
  matchExact?: boolean
  // Required URL hash for section links ('#reviews'); '' for the home
  // link so it only activates with no hash; undefined for prefix
  // links, which ignore the hash.
  matchHash?: string
}

export const NAV_LINKS: readonly NavLink[] = [
  { href: '/', label: 'Explore lids', matchPath: '/', matchExact: true, matchHash: '' },
  { href: '/brands', label: 'All Brands', matchPath: '/brands' },
  { href: '/sizes', label: 'All Sizes', matchPath: '/sizes' },
  {
    href: '/products/magnetic-aquarium-mesh-lid',
    label: 'Product details',
    matchPath: '/products',
  },
  { href: '/#reviews', label: 'Reviews', matchPath: '/', matchExact: true, matchHash: '#reviews' },
  { href: '/#features', label: 'Features', matchPath: '/', matchExact: true, matchHash: '#features' },
  { href: '/#install', label: 'How to install', matchPath: '/', matchExact: true, matchHash: '#install' },
  { href: '/#specs', label: 'Sizing', matchPath: '/', matchExact: true, matchHash: '#specs' },
  { href: '/blog', label: 'Care guides', matchPath: '/blog' },
  { href: '/#faq', label: 'FAQ', matchPath: '/', matchExact: true, matchHash: '#faq' },
]

export function isNavLinkActive(pathname: string, hash: string, link: NavLink): boolean {
  if (link.matchHash !== undefined) {
    return pathname === link.matchPath && hash === link.matchHash
  }
  if (link.matchExact) return pathname === link.matchPath
  return pathname === link.matchPath || pathname.startsWith(`${link.matchPath}/`)
}
