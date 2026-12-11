'use client'

import { useCallback, useState } from 'react'
import { Search, ShoppingCart } from 'lucide-react'
import { useCart } from '@/components/cart-provider'
import { SiteSearch } from '@/components/site-search'

// Client header actions: search + cart buttons. Rendered inside the
// server SiteHeader so the header itself stays a server component.
export function HeaderActions() {
  const { count, openCart } = useCart()
  const [searchOpen, setSearchOpen] = useState(false)
  // Stable identity: SiteSearch's Esc/body-scroll effect depends on
  // onClose, so an inline arrow would re-run that effect on every
  // header render.
  const closeSearch = useCallback(() => setSearchOpen(false), [])

  return (
    <>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          aria-label="Search"
          className="inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Search className="size-5" aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={openCart}
          aria-label={`Shopping cart${count > 0 ? `, ${count} ${count === 1 ? 'item' : 'items'}` : ''}`}
          className="relative inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <ShoppingCart className="size-5" aria-hidden="true" />
          {count > 0 ? (
            <span className="absolute -top-0.5 -right-0.5 flex min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] leading-5 font-bold text-primary-foreground">
              {count > 99 ? '99+' : count}
            </span>
          ) : null}
        </button>
      </div>
      <SiteSearch open={searchOpen} onClose={closeSearch} />
    </>
  )
}
