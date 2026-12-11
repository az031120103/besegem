import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="overflow-hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="flex items-center gap-3 text-sm font-semibold text-foreground">
          <span className="mesh size-8 rounded-lg bg-primary text-primary-foreground/40" aria-hidden="true" />
          A little more peace of mind for your aquarium
        </div>
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-12">
          <div className="rise flex flex-col items-start gap-6">
            <div className="flex flex-col gap-4">
              <p className="text-sm font-semibold text-primary-text">THE MAGNETIC MESH COVER</p>
              <h1 className="max-w-xl text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                A Fish Tank Lid That Keeps Jumpers In
              </h1>
              <p className="text-lg font-medium text-foreground/80">Feed through the lid. Help keep fish in.</p>
              <p className="max-w-md text-base leading-relaxed text-muted-foreground text-pretty md:text-lg">
                This magnetic aquarium lid combines a soft, see-through aquarium mesh cover with an easy-access feeding window. It helps keep jumpers in while letting air flow through—without hiding your aquarium.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a href="/products/magnetic-aquarium-mesh-lid#order-calculator" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-85">
                Order Custom Lid <ArrowRight className="size-4" aria-hidden="true" />
              </a>
              <a href="#versions" className="inline-flex min-h-12 items-center gap-2 rounded-xl px-3 py-3 font-semibold underline underline-offset-4 transition-colors hover:text-primary-text">
                Compare versions <ArrowRight className="size-4" aria-hidden="true" />
              </a>
            </div>
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
              <span>Cut-to-fit design</span><span aria-hidden="true">·</span><span>Magnetic hold</span><span aria-hidden="true">·</span><span>Easy feeding</span>
            </div>
          </div>
          <figure className="rise relative overflow-hidden rounded-3xl bg-secondary text-secondary-foreground" style={{ animationDelay: '120ms' }}>
            <Image src="/images/feeding-window.png" alt="Fish flakes dropped through the open feeding window of a magnetic mesh aquarium lid, with tetras below" width={1024} height={1024} sizes="(max-width: 768px) calc(100vw - 2.5rem), 52vw" priority className="aspect-[5/4] w-full object-cover md:aspect-square" />
            <figcaption className="absolute bottom-4 left-4 rounded-full bg-card px-4 py-2 text-sm font-semibold text-card-foreground shadow-sm">Designed for everyday feeding</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}
