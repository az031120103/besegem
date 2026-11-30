import Link from 'next/link'

const checks = [
  {
    title: 'Water conditions',
    note: 'Review recent test results, temperature, and how well the tank is aerated.',
  },
  {
    title: 'Recent changes',
    note: 'Think about lighting, maintenance, feeding, or new tankmates around the time it happened.',
  },
  {
    title: 'Edges and equipment',
    note: 'Look for openings around filters, cables, corners, and the full tank perimeter.',
  },
]

export function JumpProblem() {
  return (
    <section id="why" aria-labelledby="why-title" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div className="flex flex-col items-start gap-5">
          <h2 id="why-title" className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Fish jump for different reasons.
          </h2>
          <p className="leading-relaxed text-pretty">
            A jump can be connected to ordinary species-specific activity, a sudden disturbance, feeding, or a change in
            the tank. It is a clue to investigate, not a diagnosis. Repeated or new jumping deserves a calm check of the
            fish and its environment.
          </p>
          <p className="leading-relaxed text-pretty">
            A properly fitted mesh cover adds a physical barrier across the top, but it cannot identify or fix an
            underlying problem, and it cannot guarantee that a fish will not escape.
          </p>
          <Link
            href="/blog/why-do-fish-jump-out-of-aquariums.html"
            className="font-semibold underline decoration-2 underline-offset-4 transition-opacity hover:opacity-80"
          >
            Read the fish-jumping guide
          </Link>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-xl bg-primary-foreground/15 sm:grid-cols-2">
          {checks.map((check) => (
            <li key={check.title} className="flex flex-col gap-1 bg-primary p-5">
              <span className="text-lg font-bold">{check.title}</span>
              <span className="text-sm leading-relaxed">{check.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
