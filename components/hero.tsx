import Image from 'next/image'
import { AMAZON_URL } from '@/lib/links'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-20 md:pb-24">
        <div className="flex flex-col gap-6">
          <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-primary-text">
            Magnetic Anti-Jump Mesh Cover
          </p>
          <h1
            className="rise text-5xl leading-[1.02] font-extrabold tracking-tight text-balance md:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            Feed through the lid.{' '}
            <span className="underline decoration-accent decoration-4 underline-offset-8">Help keep fish in.</span>
          </h1>
          <p
            className="rise max-w-md text-base leading-relaxed text-muted-foreground text-pretty md:text-lg"
            style={{ animationDelay: '160ms' }}
          >
            This magnetic aquarium lid combines a soft, see-through aquarium mesh cover with an easy-access feeding
            window. The fish tank lid helps keep jumpers in while letting air flow through—without hiding your aquarium.
          </p>
          <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <a
              href={AMAZON_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              Get the Feeding Window version
            </a>
            <a
              href="#versions"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-secondary"
            >
              Compare versions
            </a>
          </div>
        </div>

        <div className="rise relative" style={{ animationDelay: '200ms' }}>
          <div
            className="mesh absolute -top-4 -right-4 hidden h-full w-full rounded-2xl text-primary/15 md:block"
            aria-hidden="true"
          />
          <Image
            src="/images/feeding-window.png"
            alt="Fish flakes dropped through the open feeding window of a magnetic mesh aquarium lid, with tetras below"
            width={1024}
            height={1024}
            sizes="(max-width: 768px) calc(100vw - 2.5rem), 45vw"
            priority
            className="relative aspect-square w-full rounded-2xl object-cover"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-card px-4 py-2 text-sm font-medium text-card-foreground">
            Feeding window open
          </span>
        </div>
      </div>
    </section>
  )
}
