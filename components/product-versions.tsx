import Image from 'next/image'
import { ArrowUpRight, Check, Minus } from 'lucide-react'
import { AMAZON_CLASSIC_URL, AMAZON_FEEDING_WINDOW_URL } from '@/lib/links'

const shared = ['Soft anti-jump nylon mesh', 'Strong magnetic strips', 'Cut-to-fit', '4 corner buckles']

export function ProductVersions() {
  return (
    <section id="versions" className="scroll-mt-32">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-16 md:py-24">
        <div className="flex max-w-2xl flex-col gap-3">
          <p className="text-sm font-semibold text-primary-text">FIND YOUR FIT</p>
          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">Two versions. One feeds easier.</h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">Choose an aquarium cover with a built-in feeding window or a classic fish tank cover with one continuous sheet of mesh. Both magnetic fish tank lid options use the same mesh and secure-fit kit.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
          <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground">
            <div className="relative aspect-[16/10]">
              <Image src="/images/feeding-window.png" alt="Mesh aquarium lid with its feeding window open" fill sizes="(max-width: 768px) calc(100vw - 2.5rem), 50vw" className="object-cover" />
              <span className="absolute top-4 left-4 rounded-full bg-card px-4 py-2 text-sm font-semibold text-card-foreground shadow-sm">Recommended</span>
            </div>
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-2"><h3 className="text-2xl font-semibold tracking-tight">With Feeding Window</h3><p className="leading-relaxed text-muted-foreground text-pretty">Open the window, drop in food or dose fertilizer, then close it. The lid stays on and helps keep fish inside.</p></div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {['Built-in feeding window', ...shared].map((item) => <li key={item} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary-text" aria-hidden="true" />{item}</li>)}
              </ul>
              <a href={AMAZON_FEEDING_WINDOW_URL} target="_blank" rel="noopener noreferrer" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-center font-semibold text-primary-foreground transition-opacity hover:opacity-85">Buy with Feeding Window on Amazon <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a>
            </div>
          </article>
          <article className="flex flex-col overflow-hidden rounded-3xl border border-border bg-card text-card-foreground">
            <div className="relative aspect-[16/10]"><Image src="/images/no-window.png" alt="Aquarium fully covered by a seamless magnetic mesh lid without a feeding window" fill sizes="(max-width: 768px) calc(100vw - 2.5rem), 50vw" className="object-cover" /></div>
            <div className="flex flex-1 flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-2"><h3 className="text-2xl font-semibold tracking-tight">Classic, no window</h3><p className="leading-relaxed text-muted-foreground text-pretty">One continuous sheet of mesh. A good fit for very small fish or shrimp, or if you prefer to lift a corner to feed.</p></div>
              <ul className="grid gap-3 sm:grid-cols-2">
                <li className="flex items-start gap-2 text-sm text-muted-foreground"><Minus className="mt-0.5 size-4 shrink-0" aria-hidden="true" />No feeding window</li>
                {shared.map((item) => <li key={item} className="flex items-start gap-2 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary-text" aria-hidden="true" />{item}</li>)}
              </ul>
              <a href={AMAZON_CLASSIC_URL} target="_blank" rel="noopener noreferrer" className="mt-auto flex min-h-12 items-center justify-center gap-2 rounded-xl border border-foreground px-5 py-3 text-center font-semibold transition-colors hover:bg-secondary">Buy Classic on Amazon <ArrowUpRight className="size-4 shrink-0" aria-hidden="true" /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
