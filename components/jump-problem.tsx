import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const checks = [
  { title: 'Water conditions', note: 'Review recent test results, temperature, and how well the tank is aerated.' },
  { title: 'Recent changes', note: 'Think about lighting, maintenance, feeding, or new tankmates around the time it happened.' },
  { title: 'Edges and equipment', note: 'Look for openings around filters, cables, corners, and the full tank perimeter.' },
]

export function JumpProblem() {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-32 bg-secondary text-secondary-foreground">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[1fr_1.1fr] md:gap-16 md:py-24">
        <div className="flex flex-col items-start gap-5">
          <p className="text-sm font-semibold text-primary-text">A THOUGHTFUL APPROACH</p>
          <h2 id="why-title" className="text-3xl font-semibold leading-tight tracking-tight text-balance md:text-4xl">Fish jump for different reasons.</h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">A jump can be connected to ordinary species-specific activity, a sudden disturbance, feeding, or a change in the tank. It is a clue to investigate, not a diagnosis. Repeated or new jumping deserves a calm check of the fish and its environment.</p>
          <p className="leading-relaxed text-muted-foreground text-pretty">A properly fitted mesh cover adds a physical barrier across the top, but it cannot identify or fix an underlying problem, and it cannot guarantee that a fish will not escape.</p>
          <Link href="/blog/why-do-fish-jump-out-of-aquariums.html" className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 transition-colors hover:text-primary-text">Read the fish-jumping guide <ArrowRight className="size-4" aria-hidden="true" /></Link>
        </div>
        <ul className="flex flex-col gap-3">
          {checks.map((check) => (
            <li key={check.title} className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-6 text-card-foreground">
              <span className="text-lg font-semibold">{check.title}</span>
              <span className="text-sm leading-relaxed text-muted-foreground">{check.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
