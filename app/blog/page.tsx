import Image from 'next/image'
import Link from 'next/link'
import type { Metadata } from 'next'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const metadata: Metadata = {
  title: 'Aquarium Care Blog | BESEGEM',
  description:
    'Practical aquarium care guides on choosing a fish tank lid, aquarium lid, fish tank cover, and aquarium cover.',
  keywords: ['fish tank lid', 'aquarium lid', 'fish tank cover', 'aquarium cover', 'aquarium care'],
  alternates: {
    canonical: '/blog',
  },
}

const articleHref = '/blog/aquarium-mesh-cover-pros-cons.html'

export default function BlogPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-16 md:py-24">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">BESEGEM Journal</p>
            <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-balance md:text-6xl">
              Aquarium care, made practical.
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground text-pretty">
              Straightforward guides for safer, easier fish keeping—from choosing a fish tank lid to fitting a mesh cover.
            </p>
          </div>
        </section>

        <section aria-label="Latest aquarium care articles" className="mx-auto max-w-6xl px-5 py-12 md:py-20">
          <article className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[1fr_1fr]">
            <Link href={articleHref} className="relative block min-h-64 overflow-hidden md:min-h-[28rem]">
              <Image
                src="/images/feeding-window.png"
                alt="Aquarium covered with a mesh lid that includes a feeding window"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </Link>
            <div className="flex flex-col items-start justify-center gap-5 p-6 md:p-10">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Aquarium care guide</p>
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-4xl">
                <Link href={articleHref} className="transition-colors hover:text-primary">
                  Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover
                </Link>
              </h2>
              <p className="leading-relaxed text-muted-foreground text-pretty">
                Explore the benefits and trade-offs of a fish tank lid or aquarium cover, plus practical tips for mesh size,
                materials, fit, and everyday access.
              </p>
              <Link
                href={articleHref}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                Read the guide <span aria-hidden="true">→</span>
              </Link>
            </div>
          </article>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
