'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { isNavLinkActive, NAV_LINKS } from '@/lib/nav'

// The navigation row of the header, client-rendered only so it can
// highlight the current route. The rest of the header stays a server
// component. The hash is tracked (hashchange + popstate) so section
// links activate when their homepage anchor is in the URL; it is read
// synchronously in the lazy initializer so the first client render
// already matches a deep-linked hash.
export function SiteNav() {
  const pathname = usePathname() ?? '/'
  const [hash, setHash] = useState(() =>
    typeof window === 'undefined' ? '' : window.location.hash,
  )
  useEffect(() => {
    const readHash = () => setHash(window.location.hash)
    readHash()
    window.addEventListener('hashchange', readHash)
    window.addEventListener('popstate', readHash)
    return () => {
      window.removeEventListener('hashchange', readHash)
      window.removeEventListener('popstate', readHash)
    }
  }, [])

  return (
    <nav aria-label="Main navigation" className="mx-auto max-w-6xl overflow-x-auto px-5">
      <ul className="flex w-max items-center gap-7 text-sm font-medium text-muted-foreground md:gap-9">
        {NAV_LINKS.map((link) => {
          const active = isNavLinkActive(pathname, hash, link)
          return (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`block border-b-2 py-3 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  active
                    ? 'border-primary text-foreground'
                    : 'border-transparent hover:border-primary hover:text-foreground focus-visible:border-primary focus-visible:text-foreground'
                }`}
              >
                {link.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
