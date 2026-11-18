import { Mail, MapPin } from 'lucide-react'
import { AMAZON_URL } from '@/lib/links'

export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mesh h-3 w-full text-background/15" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            An open tank, with nothing jumping out.
          </p>
          <a
            href={AMAZON_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            Shop on Amazon
          </a>
        </div>
        <div className="flex flex-col gap-4 border-t border-background/15 pt-6 text-sm text-background/70 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <p>{`© ${new Date().getFullYear()} BESEGEM · BESE Aquariums`}</p>
            <a
              href="mailto:support@besegem.com"
              className="inline-flex w-fit items-center gap-2 transition-colors hover:text-background"
            >
              <Mail className="size-4 shrink-0" aria-hidden="true" />
              <span>support@besegem.com</span>
            </a>
            <div className="inline-flex items-center gap-2" aria-label="Sample business address">
              <MapPin className="size-4 shrink-0" aria-hidden="true" />
              <span>Sample address: 88 Aquatic Commerce Way, Los Angeles, CA 90001</span>
            </div>
          </div>
          <p>Sold and shipped on Amazon.com</p>
        </div>
      </div>
    </footer>
  )
}
