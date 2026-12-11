import type { Metadata } from 'next'
import Link from 'next/link'
import { Content } from 'v0-cms/react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { cms } from '@/lib/cms'

export const dynamic = 'force-static'

export async function generateMetadata(): Promise<Metadata> {
  const page = await cms.getEntry('brand', 'about')
  return {
    title: `${page?.data.title ?? 'About BESEGEM'} | BESEGEM`,
    description: page?.data.description,
    alternates: { canonical: '/about' },
    openGraph: { title: page?.data.title, description: page?.data.description, url: '/about', type: 'website' },
  }
}

export default async function AboutPage() {
  const page = await cms.getEntry('brand', 'about')
  if (!page) throw new Error('About brand content is missing')

  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">BESEGEM · Aquarium care</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">{page.data.title}</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">Thoughtful covers and practical information for everyday fishkeeping.</p>
          </div>
        </section>
        <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16 md:flex-row md:gap-20 md:py-20">
          <section aria-labelledby="our-focus" className="flex max-w-2xl flex-1 flex-col gap-5">
            <h2 id="our-focus" className="text-2xl font-bold tracking-tight">What we do</h2>
            <Content markdown={page.body} className="brand-copy flex flex-col gap-5 leading-relaxed text-muted-foreground" />
            <div className="flex flex-wrap gap-4 pt-2 text-sm font-semibold">
              <Link className="text-primary-text underline underline-offset-4" href="/products/magnetic-aquarium-mesh-lid">Explore the cover</Link>
              <Link className="text-primary-text underline underline-offset-4" href="/blog">Read care guides</Link>
            </div>
          </section>
          <aside id="contact" className="flex scroll-mt-32 flex-col gap-6 rounded-2xl border border-border bg-card p-7 text-card-foreground md:w-80">
            <div className="flex flex-col gap-2">
              <h2 className="text-xl font-bold">Get in touch</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">Questions about a cover or your order? Contact the BESEGEM team.</p>
              <a className="break-all font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>
            </div>
            <div className="flex flex-col gap-2 border-t border-border pt-6">
              <h3 className="font-semibold">Warranty questions</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">Find the current warranty information in our FAQ. For an issue with your cover, email us at support@besegem.com.</p>
              <Link className="text-sm font-semibold text-primary-text underline underline-offset-4" href="/#faq">Visit the FAQ</Link>
            </div>
          </aside>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
