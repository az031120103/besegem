import { Mail, MapPin } from 'lucide-react'
import { AMAZON_URL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mesh h-3 w-full text-background/15" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            An open tank, helping keep fish inside.
          </p>
          <div className="flex w-full flex-col gap-5 md:w-[min(100%,28rem)] md:items-end">
            <div className="flex w-full flex-col gap-3 text-sm text-background/75 md:items-end md:text-right">
              <a
                href="mailto:support@besegem.com"
                className="inline-flex items-center gap-2 transition-colors hover:text-background md:justify-end"
              >
                <Mail className="size-4 shrink-0" aria-hidden="true" />
                <span>support@besegem.com</span>
              </a>
              <div className="inline-flex items-start gap-2 md:justify-end" aria-label="Business address">
                <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                <span className="leading-tight">13162 Judith Street<br />Baldwin Park, CA 91706</span>
              </div>
              <a href="/blog" className="transition-colors hover:text-background">
                Blog
              </a>
            </div>
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Shop on Amazon
            </a>
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-background/15 pt-6 text-sm text-background/70 md:flex-row md:items-center md:justify-between">
          <p>{`© ${new Date().getFullYear()} BESEGEM · BESE Aquariums`}</p>
          <p>Sold and shipped on Amazon.com</p>
        </div>
      </div>
    </footer>
  )
}
