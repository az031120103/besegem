import Image from 'next/image'
import Link from 'next/link'

const contents = [
  { id: 'why-fish-jump', label: 'Why a fish might jump' },
  { id: 'what-to-check', label: 'What to check first' },
  { id: 'reduce-risk', label: 'Reduce escape risk' },
  { id: 'questions', label: 'Common questions' },
]

export function FishJumpingGuideArticle() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:py-20">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/blog" className="transition-colors hover:text-foreground">Blog</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page" className="text-foreground">Why Fish Jump</span>
      </nav>

      <header className="mb-8 flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Fish behavior guide</p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-6xl">
          Why Do Fish Jump Out of Aquariums?
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Learn what to observe, which tank conditions to review, and how to reduce escape routes without treating a lid
          as a substitute for good aquarium care.
        </p>
        <p className="text-sm text-muted-foreground">Published <time dateTime="2026-11-29">November 29, 2026</time> · Aquarium care guide</p>
      </header>

      <figure className="mb-10 grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[1.15fr_0.85fr]">
        <div className="relative aspect-[16/10]">
          <Image
            src="/images/buyer-review-3.jpeg"
            alt="Customer-shared photo of an aquarium with a mesh cover installed"
            fill
            sizes="(max-width: 768px) calc(100vw - 2.5rem), 58vw"
            priority
            className="object-cover"
          />
        </div>
        <figcaption className="flex flex-col justify-center gap-3 p-6 md:p-8">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary-text">A physical barrier</span>
          <p className="text-xl font-bold leading-snug text-foreground">
            A fitted cover can close an open top. It does not explain why a fish jumped or guarantee that it cannot get out.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Check the complete perimeter and every opening around equipment; the fit matters as much as the mesh panel.
          </p>
        </figcaption>
      </figure>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_15rem]">
        <nav
          aria-label="On this page"
          className="h-fit rounded-2xl border border-border bg-card p-5 md:col-start-2 md:row-start-1 md:sticky md:top-24"
        >
          <h2 className="font-bold text-foreground">On this page</h2>
          <ul className="mt-3 flex flex-col gap-3 text-sm">
            {contents.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="text-muted-foreground transition-colors hover:text-primary-text">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-w-0 space-y-10 text-base leading-8 text-muted-foreground md:col-start-1 md:row-start-1">
          <p className="rounded-2xl border border-primary/25 bg-primary/5 p-6 text-lg font-medium leading-relaxed text-foreground">
            Short answer: there is no single explanation for every jump. Treat it as a prompt to observe the fish, review
            recent changes, and check for escape gaps—not as proof of one specific illness or water problem.
          </p>

          <section id="why-fish-jump" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Why might a fish jump?
            </h2>
            <p>
              Context is more useful than guessing from one event. Note the time, what was happening just beforehand, and
              whether the same fish or several fish are involved. Species, age, tank layout, and routine can all change
              what is normal for an individual aquarium. For example, a peer-reviewed{' '}
              <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0061617" target="_blank" rel="noopener noreferrer" className="font-semibold text-primary-text underline underline-offset-4">
                study of Trinidadian guppies
              </a>{' '}
              documented spontaneous aerial jumping and proposed a possible dispersal function; that species-specific
              finding should not be generalized to every aquarium fish.
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <article className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-bold text-foreground">Activity or feeding</h3>
                <p className="mt-2 text-sm leading-relaxed">Record whether the jump happened during feeding, surface activity, or a familiar routine.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-5">
                <h3 className="font-bold text-foreground">A sudden disturbance</h3>
                <p className="mt-2 text-sm leading-relaxed">Consider lights switching on, tank maintenance, movement near the aquarium, or a recent change in setup.</p>
              </article>
              <article className="rounded-2xl border border-border bg-card p-5 sm:col-span-2">
                <h3 className="font-bold text-foreground">A change in conditions or social behavior</h3>
                <p className="mt-2 text-sm leading-relaxed">
                  Repeated jumping, chasing, unusual breathing, or a change in appetite deserves a broader check of water
                  conditions, tankmates, and equipment. None of these signs alone identifies a cause.
                </p>
              </article>
            </div>
          </section>

          <section id="what-to-check" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              What to check first
            </h2>
            <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-primary-text">
              <li>
                <strong className="text-foreground">Review water test results.</strong> Check the parameters you track
                for your species, including ammonia, nitrite, pH, and temperature. Use a reliable test kit and compare
                results with an established care source; do not infer a specific water issue from jumping alone.
              </li>
              <li>
                <strong className="text-foreground">Observe breathing and tank activity.</strong> Look for surface
                gasping, rapid gill movement, chasing, or one fish being repeatedly cornered. If a fish appears ill or
                injured, contact an aquatic veterinarian or an experienced fish-health professional.
              </li>
              <li>
                <strong className="text-foreground">Review recent changes.</strong> Note water changes, new tankmates,
                feeding changes, filter maintenance, lighting changes, or anything that may have disturbed the tank.
              </li>
              <li>
                <strong className="text-foreground">Inspect the whole top edge.</strong> Check corners, filter cutouts,
                cords, tubing, and any gap large enough for the fish to reach.
              </li>
            </ol>
            <p>
              Water quality matters to aquarium fish health, but a jump is not a diagnostic test. The{' '}
              <a
                href="https://ask.ifas.ufl.edu/publication/FA031"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-primary-text underline underline-offset-4"
              >
                UF/IFAS guide to ammonia in aquatic systems
              </a>{' '}
              explains why ammonia should be monitored. This reference supports the water-quality guidance, but a jump
              is not a diagnostic test. For species-specific behavior, consult a trusted care reference or aquatic
              veterinarian rather than assuming a single cause.
            </p>
          </section>

          <section id="reduce-risk" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              How to reduce escape risk
            </h2>
            <ul className="list-disc space-y-3 pl-6 marker:text-primary-text">
              <li>Address any water, equipment, or social issue you find; a cover does not fix the underlying condition.</li>
              <li>Use a cover designed for the aquarium and the fish you keep, then close gaps around the perimeter and equipment.</li>
              <li>Check the mesh opening size and fit against the fish present, including small juveniles or fry where relevant.</li>
              <li>After installation, inspect the edges again and repeat the check after maintenance or moving equipment.</li>
            </ul>
            <aside className="rounded-2xl border border-primary/25 bg-primary/5 p-6 text-foreground">
              <h3 className="text-xl font-extrabold">What a mesh cover can—and cannot—do</h3>
              <p className="mt-2 leading-relaxed">
                A correctly fitted mesh top can act as a physical barrier while leaving the top open to airflow. It is
                not a guarantee against escapes, a sealed enclosure, or a replacement for suitable water and tankmate
                care. Follow the product instructions and recheck all openings after trimming.
              </p>
            </aside>
          </section>

          <section id="questions" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Common questions
            </h2>
            <details className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-bold text-foreground">Does one jump mean the water is bad?</summary>
              <p className="mt-3 text-sm leading-relaxed">No. A jump alone cannot identify water quality, illness, or any one trigger. Check observations and test results together.</p>
            </details>
            <details className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-bold text-foreground">Will a mesh lid stop every fish from escaping?</summary>
              <p className="mt-3 text-sm leading-relaxed">No cover can promise that. Fit the cover for the tank and fish, and inspect openings around equipment and corners.</p>
            </details>
          </section>

          <section aria-labelledby="sources-title" className="space-y-3 border-t border-border pt-6">
            <h2 id="sources-title" className="text-lg font-extrabold text-foreground">Sources and further reading</h2>
            <ul className="list-disc space-y-2 pl-6 text-sm leading-relaxed">
              <li><a href="https://ask.ifas.ufl.edu/publication/FA031" target="_blank" rel="noopener noreferrer" className="text-primary-text underline underline-offset-4">University of Florida IFAS Extension, Ammonia in Aquatic Systems</a></li>
              <li><a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0061617" target="_blank" rel="noopener noreferrer" className="text-primary-text underline underline-offset-4">Soares &amp; Bierman, Aerial Jumping in the Trinidadian Guppy (2013)</a></li>
            </ul>
            <p className="text-sm leading-relaxed">The UF/IFAS page supports the ammonia-monitoring advice. The PLOS study describes one species-specific jumping behavior; it does not establish the cause of an individual aquarium fish jumping.</p>
          </section>

          <section aria-labelledby="related-guides-title" className="rounded-2xl border border-border bg-card p-6">
            <h2 id="related-guides-title" className="text-xl font-extrabold text-foreground">Related aquarium guides</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li><Link href="/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html" className="font-semibold text-primary-text underline underline-offset-4">How to measure an aquarium for a mesh lid</Link></li>
              <li><Link href="/blog/aquarium-mesh-cover-pros-cons.html" className="font-semibold text-primary-text underline underline-offset-4">Mesh aquarium cover benefits and trade-offs</Link></li>
              <li><Link href="/products/magnetic-aquarium-mesh-lid" className="font-semibold text-primary-text underline underline-offset-4">BESEGEM magnetic aquarium mesh lid product guide</Link></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  )
}
