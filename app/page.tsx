import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { JumpProblem } from '@/components/jump-problem'
import { ProductVersions } from '@/components/product-versions'
import { CustomerReviews } from '@/components/customer-reviews'
import { Features } from '@/components/features'
import { InstallSteps } from '@/components/install-steps'
import { KitSpecs } from '@/components/kit-specs'
import { Faq, faqs } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'
import type { Metadata } from 'next'

const siteUrl = 'https://www.besegem.com'
const organizationId = `${siteUrl}/#organization`

export const metadata: Metadata = {
  title: 'Fish Tank Lid & Aquarium Mesh Cover | BESEGEM',
  alternates: {
    canonical: '/',
  },
}

// WebSite + Organization + FAQPage. The FAQPage questions and answers are
// built from the same `faqs` array the visible FAQ section renders, so the
// structured data always matches the visible text verbatim.
const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: 'BESEGEM',
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: 'BESEGEM',
      url: siteUrl,
      email: 'support@besegem.com',
    },
    {
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: f.a,
        },
      })),
    },
  ],
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <SiteHeader />
      <main>
        <Hero />
        <JumpProblem />
        <ProductVersions />
        <CustomerReviews />
        <Features />
        <InstallSteps />
        <KitSpecs />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
