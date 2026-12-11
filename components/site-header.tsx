import { Truck } from 'lucide-react'
import { HeaderActions } from '@/components/header-actions'
import { SiteNav } from '@/components/site-nav'

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/95 text-foreground backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:h-20">
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="BESEGEM home">
          <span className="mesh size-8 rounded-lg bg-primary text-primary-foreground/40" aria-hidden="true" />
          <span className="text-xl font-bold tracking-tight">BESEGEM</span>
        </a>
        <p className="hidden min-w-0 flex-1 items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground md:flex">
          <Truck className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">Free Worldwide Shipping</span>
        </p>
        <HeaderActions />
      </div>
      <SiteNav />
    </header>
  )
}
