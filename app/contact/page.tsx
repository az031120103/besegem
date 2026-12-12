import type { Metadata } from 'next'
import { ContactForm } from '@/components/contact-form'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Contact Us | BESEGEM',
  description:
    'Questions about a custom aquarium mesh lid, tank fit, an oversize lid, or your order? Send the BESEGEM team a message and we will reply within 1–2 business days.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Us | BESEGEM',
    description:
      'Questions about a custom aquarium mesh lid, tank fit, an oversize lid, or your order? Send the BESEGEM team a message.',
    url: '/contact',
    type: 'website',
  },
}

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">
              BESEGEM · Get in touch
            </p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">
              Contact Us
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Tell us about your tank or your order and we&apos;ll help you confirm the fit.
              We reply within 1–2 business days.
            </p>
          </div>
        </section>
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <ContactForm />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
