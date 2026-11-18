import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { JumpProblem } from '@/components/jump-problem'
import { Features } from '@/components/features'
import { InstallSteps } from '@/components/install-steps'
import { SizeQuote } from '@/components/size-quote'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <JumpProblem />
        <Features />
        <InstallSteps />
        <SizeQuote />
        <Faq />
      </main>
      <SiteFooter />
    </>
  )
}
