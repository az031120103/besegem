import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { JumpProblem } from '@/components/jump-problem'
import { ProductVersions } from '@/components/product-versions'
import { CustomerReviews } from '@/components/customer-reviews'
import { Features } from '@/components/features'
import { InstallSteps } from '@/components/install-steps'
import { KitSpecs } from '@/components/kit-specs'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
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
