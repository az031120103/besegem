import { AMAZON_URL } from '@/lib/links'

const links = [
  { href: '/#versions', label: 'Versions' },
  { href: '/#reviews', label: 'Reviews' },
  { href: '/blog', label: 'Blog' },
  { href: '/#features', label: 'Features' },
  { href: '/#install', label: 'Install' },
  { href: '/#specs', label: 'Fit & Kit' },
  { href: '/#faq', label: 'FAQ' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="/" className="flex items-center gap-2" aria-label="BESEGEM home">
          <span className="mesh size-7 rounded-md bg-primary text-primary-foreground/40" aria-hidden="true" />
          <span className="text-lg font-extrabold tracking-tight">BESEGEM</span>
        </a>
        <nav aria-label="Page sections" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a href="/blog" className="rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground md:hidden">
          Blog
        </a>
        <a
          href={AMAZON_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          Shop on Amazon
        </a>
      </div>
    </header>
  )
}
