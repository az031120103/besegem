import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Shipping Policy | BESEGEM',
  description:
    'BESEGEM shipping policy: 1 business day production for custom-cut mesh lids, free worldwide shipping on standard orders, and 7–10 business day delivery to major destinations.',
  alternates: { canonical: '/shipping-policy' },
  openGraph: {
    title: 'Shipping Policy | BESEGEM',
    description:
      '1 business day production, free worldwide shipping, and 7–10 business day delivery to major destinations.',
    url: '/shipping-policy',
    type: 'website',
  },
}

export default function ShippingPolicyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">BESEGEM · Policies</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">Shipping Policy</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Every BESEGEM lid is custom-cut to order, inspected, and then shipped to you.
            </p>
          </div>
        </section>
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-5 py-16 md:py-20">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Production time</h2>
            <p className="leading-relaxed text-muted-foreground">
              Production takes 1 business day for custom cutting and quality inspection. Your lid is cut to the dimensions you submitted at checkout and inspected before it is packed for shipment.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Shipping cost</h2>
            <p className="leading-relaxed text-muted-foreground">
              Free Worldwide Shipping ($0.00) on all standard custom mesh lid orders. There is no shipping charge at checkout for standard orders.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Estimated delivery</h2>
            <p className="leading-relaxed text-muted-foreground">
              Estimated delivery is 7–10 business days to major destinations, after the 1 business day production time. Delivery times are estimates and may vary by destination, carrier, and local customs clearance.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Order tracking</h2>
            <p className="leading-relaxed text-muted-foreground">
              A tracking number is sent to your email upon shipment. You can check your order status anytime at{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="/order">/order</a>.
              If your tracking information has not updated for several days, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              with your order number.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Customs &amp; duties</h2>
            <p className="leading-relaxed text-muted-foreground">
              International orders may be subject to local import duties and taxes, as determined by the regulations of the destination country. Any such charges are the responsibility of the customer and are not included in the product price or shipping cost.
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
