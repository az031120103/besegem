import Link from 'next/link'

const contents = [
  { id: 'before-measuring', label: 'Before you measure' },
  { id: 'measure-step-by-step', label: 'Measure step by step' },
  { id: 'record-obstructions', label: 'Record equipment cutouts' },
  { id: 'measurement-questions', label: 'Common questions' },
]

export function AquariumMeasurementGuideArticle() {
  return (
    <article className="mx-auto max-w-6xl px-5 py-12 md:py-20">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/blog" className="transition-colors hover:text-foreground">Blog</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page" className="text-foreground">Measure an Aquarium</span>
      </nav>

      <header className="mb-8 flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Fit and installation guide</p>
        <h1 className="max-w-4xl text-4xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-6xl">
          How to Measure an Aquarium for a Mesh Lid
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">
          Record the outside footprint, tank-top style, and equipment positions before you choose a size or trim a
          cut-to-fit cover. This guide explains what to note; always confirm fit against the current product instructions.
        </p>
        <p className="text-sm text-muted-foreground">Published <time dateTime="2026-11-29">November 29, 2026</time> · Aquarium care guide</p>
      </header>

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
            Quick method: measure the outside length and width at the surface where the cover will attach, then map every
            filter, cable, tube, and corner that interrupts that edge. Do not guess a trim allowance; check the current
            instructions before cutting.
          </p>

          <figure className="overflow-hidden rounded-2xl border border-border bg-card p-4 md:p-8">
            <svg viewBox="60 0 600 430" role="img" aria-labelledby="tank-measurement-title tank-measurement-description" className="h-auto w-full">
              <title id="tank-measurement-title">Top-view aquarium measuring diagram</title>
              <desc id="tank-measurement-description">A rectangular aquarium viewed from above. Arrows mark the outside length and outside width. A filter and cable are shown as obstructions to record from one reference corner.</desc>
              <defs>
                <marker id="tank-measurement-arrow" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto-start-reverse" markerUnits="strokeWidth">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#9c3d00" />
                </marker>
              </defs>
              <rect x="170" y="100" width="390" height="230" rx="20" fill="#f6f4f1" stroke="#171717" strokeWidth="6" />
              <rect x="188" y="118" width="354" height="194" rx="10" fill="#ffffff" stroke="#9c3d00" strokeDasharray="10 8" strokeWidth="3" />
              <line x1="170" y1="68" x2="560" y2="68" stroke="#9c3d00" strokeWidth="3" markerStart="url(#tank-measurement-arrow)" markerEnd="url(#tank-measurement-arrow)" />
              <text x="365" y="44" textAnchor="middle" fill="#171717" fontSize="30" fontWeight="700">OUTSIDE LENGTH</text>
              <line x1="125" y1="100" x2="125" y2="330" stroke="#9c3d00" strokeWidth="3" markerStart="url(#tank-measurement-arrow)" markerEnd="url(#tank-measurement-arrow)" />
              <text x="82" y="218" textAnchor="middle" fill="#171717" fontSize="28" fontWeight="700" transform="rotate(-90 82 218)">OUTSIDE WIDTH</text>
              <rect x="470" y="128" width="62" height="58" rx="8" fill="#f1e9e2" stroke="#171717" strokeWidth="2" />
              <text x="501" y="162" textAnchor="middle" fill="#171717" fontSize="20" fontWeight="700">FILTER</text>
              <path d="M 515 186 C 590 205 600 260 575 291" fill="none" stroke="#171717" strokeWidth="4" strokeDasharray="8 7" />
              <circle cx="575" cy="291" r="7" fill="#9c3d00" />
              <text x="365" y="370" textAnchor="middle" fill="#171717" fontSize="28" fontWeight="700">Mark equipment from one reference corner</text>
              <text x="365" y="398" textAnchor="middle" fill="#514941" fontSize="22">Illustrative top view · not to scale</text>
            </svg>
            <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Measure the outside footprint and note where each obstruction sits. This schematic is illustrative, not a product template.
            </figcaption>
          </figure>

          <section id="before-measuring" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Before you measure
            </h2>
            <ul className="list-disc space-y-3 pl-6 marker:text-primary-text">
              <li>Use a flexible tape measure or ruler and write down one unit consistently, such as inches or centimeters.</li>
              <li>Measure at the surface where the cover hardware will sit, not at the waterline or the inner opening.</li>
              <li>Identify whether the tank is rimless or has a molded frame. The mounting surface may differ, so check that it is compatible with the current cover instructions.</li>
              <li>Keep filters, lights, and cables in their normal positions so you can record the openings they require.</li>
            </ul>
          </section>

          <section id="measure-step-by-step" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Measure step by step
            </h2>
            <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-primary-text">
              <li>
                <strong className="text-foreground">Measure the outside length.</strong> Measure across the full outside
                edge at the top. Repeat at the front, middle, and back if the tank or frame is not perfectly straight.
              </li>
              <li>
                <strong className="text-foreground">Measure the outside width.</strong> Measure from the outside front
                edge to the outside back edge. Check both ends if the tank is bowed or the frame is irregular.
              </li>
              <li>
                <strong className="text-foreground">Record the largest reading and the shape.</strong> Note whether the
                tank is rectangular, bow-front, curved, or has unusual corners. Do not assume a product fits a shape
                unless its current listing or instructions say so.
              </li>
              <li>
                <strong className="text-foreground">Check the mounting surface.</strong> For a framed tank, record the
                outer frame footprint and check whether the strip can sit flat. For a rimless tank, record the outer
                glass footprint and note the glass edge. Confirm compatibility before ordering.
              </li>
            </ol>
          </section>

          <section id="record-obstructions" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Record equipment cutouts from a reference corner
            </h2>
            <p>
              Pick one corner as your starting point. For each filter, cord, airline, heater cable, or support arm,
              measure its distance from that corner and its width where it crosses the top edge. Add a quick sketch and
              label each item. This is more reliable than writing “cut around filter” after the mesh is already laid out.
            </p>
            <p>
              If equipment moves or more than one item shares a gap, make a paper template first. Confirm the opening
              size and placement against the installation instructions, and leave no unplanned route around the mesh or
              frame. Trim only after the cover is positioned and secured as directed.
            </p>
          </section>

          <section aria-labelledby="rim-measurement-title" className="space-y-4">
            <h2 id="rim-measurement-title" className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              What to record for each tank top
            </h2>
            <div className="overflow-x-auto rounded-2xl border border-border bg-card">
              <table className="min-w-full text-left text-sm leading-relaxed">
                <caption className="sr-only">Measurements and compatibility checks for rimless and framed aquariums</caption>
                <thead className="border-b border-border text-foreground">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-bold">Tank top</th>
                    <th scope="col" className="px-4 py-3 font-bold">Record before ordering</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr>
                    <th scope="row" className="px-4 py-3 font-semibold text-foreground">Rimless glass</th>
                    <td className="px-4 py-3">Outside length and width, glass-edge details, and the equipment positions along the top.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-4 py-3 font-semibold text-foreground">Molded frame</th>
                    <td className="px-4 py-3">Outside frame footprint, flat mounting area, frame shape, and equipment positions.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <aside className="rounded-2xl border border-primary/25 bg-primary/5 p-6 text-foreground">
            <h2 className="text-xl font-extrabold">Avoid these measuring mistakes</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
              <li>Measuring only the clear water opening when the cover attaches on the outside edge.</li>
              <li>Measuring once and missing a bowed side, uneven frame, or a corner that is out of square.</li>
              <li>Forgetting cords, filter lips, hinges, or light supports that interrupt the perimeter.</li>
              <li>Cutting first and checking the product&apos;s size range or fit instructions afterward.</li>
            </ul>
          </aside>

          <section id="measurement-questions" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Common questions
            </h2>
            <details className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-bold text-foreground">Should I measure the inside or outside?</summary>
              <p className="mt-3 text-sm leading-relaxed">For the BESEGEM mesh-cover guide, begin with the outside perimeter and confirm where the mounting strips sit in the current instructions. Do not use an inside measurement unless the product instructions specifically request it.</p>
            </details>
            <details className="group rounded-xl border border-border bg-card p-5">
              <summary className="cursor-pointer font-bold text-foreground">How much extra mesh should I leave?</summary>
              <p className="mt-3 text-sm leading-relaxed">Do not guess an allowance. Follow the current product instructions and trim only after positioning and securing the cover as directed.</p>
            </details>
          </section>

          <section aria-labelledby="measurement-links-title" className="rounded-2xl border border-border bg-card p-6">
            <h2 id="measurement-links-title" className="text-xl font-extrabold text-foreground">Continue with the fit and installation guides</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li><Link href="/products/magnetic-aquarium-mesh-lid#fit-and-kit" className="font-semibold text-primary-text underline underline-offset-4">Check the BESEGEM product fit and current size notes</Link></li>
              <li><Link href="/products/magnetic-aquarium-mesh-lid#installation" className="font-semibold text-primary-text underline underline-offset-4">Review the installation overview</Link></li>
              <li><Link href="/blog/why-do-fish-jump-out-of-aquariums.html" className="font-semibold text-primary-text underline underline-offset-4">Why fish may jump out of aquariums</Link></li>
              <li><Link href="/blog/aquarium-mesh-cover-pros-cons.html" className="font-semibold text-primary-text underline underline-offset-4">Mesh cover benefits and trade-offs</Link></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  )
}
