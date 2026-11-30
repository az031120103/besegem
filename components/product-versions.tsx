import Image from 'next/image'
import { ArrowUpRight, Check, Minus } from 'lucide-react'
import { AMAZON_CLASSIC_URL, AMAZON_FEEDING_WINDOW_URL } from '@/lib/links'

const shared = ['Soft anti-jump nylon mesh', 'Strong magnetic strips', 'Cut-to-fit', '4 corner buckles']

export function ProductVersions() {
  return (
    <section id="versions" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20 md:py-28">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Two versions. One feeds easier.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Choose an aquarium cover with a built-in feeding window or a classic fish tank cover with one continuous
            sheet of mesh. Both magnetic fish tank lid options use the same mesh and secure-fit kit.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-[1.35fr_1fr]">
          <article className="flex flex-col overflow-hidden rounded-2xl bg-primary text-primary-foreground">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/feeding-window.png"
                alt="Mesh aquarium lid with its feeding window open"
                fill
                sizes="(max-width: 768px) calc(100vw - 2.5rem), 58vw"
                className="object-cover"
              />
              <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                Recommended
              </span>
            </div>
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-extrabold tracking-tight">With Feeding Window</h3>
                <p className="leading-relaxed text-primary-foreground text-pretty">
                  Open the window, drop in food or dose fertilizer, then close it. The lid stays on and helps keep fish inside.
                </p>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                <li className="flex items-start gap-2 font-medium">
                  <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                  Built-in feeding window
                </li>
                {shared.map((s) => (
                  <li key={s} className="flex items-start gap-2 text-primary-foreground">
                    <Check className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={AMAZON_FEEDING_WINDOW_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex h-14 items-center justify-center gap-2 rounded-full border-2 border-white bg-white px-5 font-bold text-primary-text shadow-[0_4px_0_0_rgba(23,23,23,0.22)] transition-all hover:-translate-y-0.5 hover:bg-secondary hover:shadow-[0_6px_0_0_rgba(23,23,23,0.22)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Buy with Feeding Window on Amazon
                <ArrowUpRight className="size-5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
            <div className="relative aspect-[16/10]">
              <Image
                src="/images/no-window.png"
                alt="Aquarium fully covered by a seamless magnetic mesh lid without a feeding window"
                fill
                sizes="(max-width: 768px) calc(100vw - 2.5rem), 42vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-2">
                <h3 className="text-2xl font-extrabold tracking-tight">Classic, no window</h3>
                <p className="leading-relaxed text-muted-foreground text-pretty">
                  One continuous sheet of mesh. A good fit for very small fish or shrimp, or if you prefer to lift a
                  corner to feed.
                </p>
              </div>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-2 text-muted-foreground">
                  <Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  No feeding window
                </li>
                {shared.map((s) => (
                  <li key={s} className="flex items-start gap-2">
                    <Check className="mt-0.5 size-4 shrink-0 text-primary-text" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
              <a
                href={AMAZON_CLASSIC_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto flex h-12 items-center justify-center rounded-full border border-foreground/20 font-medium transition-colors hover:bg-secondary"
              >
                Buy Classic on Amazon
              </a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
