import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Return & Refund Policy | BESEGEM',
  description:
    'BESEGEM return and refund policy for custom-cut aquarium mesh lids: free cancellation before production, 30-day guarantee for damaged, defective, or incorrectly cut items, and refunds to the original payment method via Stripe.',
  alternates: { canonical: '/refund-policy' },
  openGraph: {
    title: 'Return & Refund Policy | BESEGEM',
    description:
      'Custom-cut lids, free cancellation before production, and a 30-day guarantee for damaged, defective, or incorrectly cut items.',
    url: '/refund-policy',
    type: 'website',
  },
}

export default function RefundPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">BESEGEM · Policies</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">Return &amp; Refund Policy</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Every BESEGEM lid is custom-cut to order, to the dimensions you submit at checkout. Please read this policy before ordering.
            </p>
          </div>
        </section>
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-5 py-16 md:py-20">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Custom-cut to order</h2>
            <p className="leading-relaxed text-muted-foreground">
              Each lid is made to order and cut to the dimensions you provide. Because a custom-cut lid cannot be resold as new, returns work differently from off-the-shelf products. The sections below explain when you can cancel, when we replace or refund, and when an order is non-returnable.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Order cancellation</h2>
            <p className="leading-relaxed text-muted-foreground">
              Free cancellation and a full refund are available if you request cancellation by email before cutting and production start. Production begins within 1 business day of ordering, so please email us as soon as possible after ordering if you need to cancel. To cancel, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              with your order number. Once production has started, the order can no longer be cancelled.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Damaged, defective, or incorrectly cut items</h2>
            <p className="leading-relaxed text-muted-foreground">
              We offer a 30-day guarantee from the delivery date. If your lid arrives damaged, defective, or cut outside the dimensions you ordered, contact us within 30 days of delivery with photo proof of the problem. We will provide a free replacement or a full refund. To start a claim, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              with your order number and photos showing the damage, defect, or measurement difference.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Custom size errors</h2>
            <p className="leading-relaxed text-muted-foreground">
              Because each lid is custom-cut to the dimensions you submit, orders cut to the dimensions you provided are non-returnable, including when the error comes from a buyer measurement mistake. Please measure the outside perimeter of your tank carefully before ordering, and account for filters, cables, and other equipment. If you are unsure about a measurement, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              before ordering and we will be happy to help.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Refund processing</h2>
            <p className="leading-relaxed text-muted-foreground">
              Approved refunds are returned to the original payment method via Stripe within 5–10 business days. The exact time for the refund to appear on your statement depends on your bank or card issuer. If you have not received an approved refund after 10 business days, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              with your order number and we will check the status.
            </p>
          </section>
          <section className="flex flex-col gap-4 border-t border-border pt-10">
            <h2 className="text-2xl font-bold tracking-tight">Contact</h2>
            <p className="leading-relaxed text-muted-foreground">
              Support is by email only. Email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              and we reply within 1–2 business days.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
