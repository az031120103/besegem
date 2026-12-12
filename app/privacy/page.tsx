import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Privacy Policy | BESEGEM',
  description:
    'BESEGEM privacy policy: what checkout data we collect, how it is used for fulfillment and email support, and how payments are processed by Stripe without BESEGEM ever seeing full credit card numbers.',
  alternates: { canonical: '/privacy' },
  openGraph: {
    title: 'Privacy Policy | BESEGEM',
    description:
      'How BESEGEM collects and uses checkout data for fulfillment and email support, and how Stripe processes payments.',
    url: '/privacy',
    type: 'website',
  },
}

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">BESEGEM · Policies</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">Privacy Policy</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              We collect only the information we need to make, ship, and support your custom-cut lid.
            </p>
          </div>
        </section>
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-5 py-16 md:py-20">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Information we collect</h2>
            <p className="leading-relaxed text-muted-foreground">
              When you place an order, we collect your name, email address, phone number, shipping address, and custom lid dimensions. We collect this information solely to fulfill your order — to cut your lid to the dimensions you submitted, ship it to your address, send you order and tracking updates, and provide email customer support.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">How we use your information</h2>
            <p className="leading-relaxed text-muted-foreground">
              We use your information only for order fulfillment and email customer support. We do not sell your personal information, and we do not use it for advertising to third parties. We may share the information needed to ship your order with the carrier and payment processor that handle your order.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Payments</h2>
            <p className="leading-relaxed text-muted-foreground">
              Payments are processed by Stripe through Stripe hosted checkout. When you pay, your payment details are entered directly with Stripe. BESEGEM never sees or stores your full credit card numbers. Stripe processes payment information under its own privacy policy and security practices.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Data retention and security</h2>
            <p className="leading-relaxed text-muted-foreground">
              We keep order information only as long as needed to fulfill your order, handle returns or warranty claims, and meet legal and accounting obligations. We take reasonable steps to protect your information from unauthorized access, but no method of transmission or storage is completely secure.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Your rights: access and deletion</h2>
            <p className="leading-relaxed text-muted-foreground">
              You can request access to the personal information we hold about you, or ask us to delete it, by emailing{' '}
              <Link className="font-semibold text-primary-text underline underline-offset-4" href="/contact">support@besegem.com</Link>{' '}
              from the email address associated with your order. Please include your order number so we can locate your records. We will respond within 1–2 business days. Some information may need to be kept for legal, accounting, or fraud-prevention reasons even after a deletion request.
            </p>
          </section>
          <section className="flex flex-col gap-4 border-t border-border pt-10">
            <h2 className="text-2xl font-bold tracking-tight">Contact</h2>
            <p className="leading-relaxed text-muted-foreground">
              Support is by email only. For privacy questions or requests, email{' '}
              <Link className="font-semibold text-primary-text underline underline-offset-4" href="/contact">support@besegem.com</Link>{' '}
              and we reply within 1–2 business days. We do not offer live chat or phone support.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
