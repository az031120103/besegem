import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'

export const dynamic = 'force-static'

export const metadata: Metadata = {
  title: 'Terms of Service | BESEGEM',
  description:
    'BESEGEM terms of service for custom-cut aquarium mesh lids: custom order accuracy, USD pricing, Stripe hosted checkout, intellectual property, and limitation of liability.',
  alternates: { canonical: '/terms' },
  openGraph: {
    title: 'Terms of Service | BESEGEM',
    description:
      'Terms for ordering custom-cut BESEGEM aquarium mesh lids, including order accuracy, pricing, and payment processing.',
    url: '/terms',
    type: 'website',
  },
}

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="border-b border-border bg-secondary text-secondary-foreground">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-16 md:py-24">
            <p className="font-mono text-sm uppercase tracking-widest text-primary-text">BESEGEM · Policies</p>
            <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-balance md:text-6xl">Terms of Service</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              These terms govern your use of besegem.com and your purchase of BESEGEM custom-cut aquarium mesh lids.
            </p>
          </div>
        </section>
        <div className="mx-auto flex max-w-4xl flex-col gap-10 px-5 py-16 md:py-20">
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Custom orders and order accuracy</h2>
            <p className="leading-relaxed text-muted-foreground">
              Every BESEGEM lid is custom-cut to the dimensions you submit at checkout. You are responsible for the accuracy of the dimensions, tank size, and any other specifications you provide. Please measure the outside perimeter of your tank carefully and account for filters, cables, and other equipment before ordering. Lids cut to the dimensions you submitted are non-returnable, including when the error comes from a buyer measurement mistake. See our{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="/refund-policy">Return &amp; Refund Policy</a>{' '}
              for details. Production begins within 1 business day of ordering.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Pricing and payment</h2>
            <p className="leading-relaxed text-muted-foreground">
              All prices on this site are in US dollars (USD). The price shown at checkout is the price you pay, except for any import duties or taxes that may apply in your destination country, which are your responsibility. Payments are processed through Stripe hosted checkout. By placing an order, you agree to pay the full order amount using a payment method accepted by Stripe. We do not store full credit card numbers on our servers.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Shipping</h2>
            <p className="leading-relaxed text-muted-foreground">
              Production takes 1 business day for custom cutting and quality inspection. Standard shipping is free worldwide, with estimated delivery of 7–10 business days to major destinations, subject to local customs clearance. See our{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="/shipping-policy">Shipping Policy</a>{' '}
              for details.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Intellectual property</h2>
            <p className="leading-relaxed text-muted-foreground">
              All content on this site, including text, images, logos, and design, is the property of BESEGEM or its licensors and is protected by applicable intellectual property laws. You may not reproduce, distribute, or use any site content for commercial purposes without our prior written permission.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Limitation of liability</h2>
            <p className="leading-relaxed text-muted-foreground">
              A BESEGEM mesh lid helps reduce the risk of fish jumping out when installed properly, but it is not an absolute guarantee against fish escaping. No cover can guarantee that a fish will never escape. Always check the fit around tank equipment, inspect the cover regularly, and follow normal aquarium care practices. To the maximum extent permitted by law, BESEGEM is not liable for any indirect, incidental, or consequential damages, including loss of fish or other livestock, arising from the use of our products. Our total liability for any claim is limited to the amount you paid for the product in question.
            </p>
          </section>
          <section className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold tracking-tight">Acceptable use</h2>
            <p className="leading-relaxed text-muted-foreground">
              You agree not to use this site for any unlawful purpose, to submit false or misleading order information, or to interfere with the operation of the site or its checkout process. We may refuse or cancel any order at our discretion, including orders with incomplete, inaccurate, or fraudulent information.
            </p>
          </section>
          <section className="flex flex-col gap-4 border-t border-border pt-10">
            <h2 className="text-2xl font-bold tracking-tight">Contact</h2>
            <p className="leading-relaxed text-muted-foreground">
              Support is by email only. For questions about these terms or your order, email{' '}
              <a className="font-semibold text-primary-text underline underline-offset-4" href="mailto:support@besegem.com">support@besegem.com</a>{' '}
              and we reply within 1–2 business days. We do not offer live chat or phone support.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
