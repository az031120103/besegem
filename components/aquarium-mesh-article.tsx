import Image from 'next/image'
import Link from 'next/link'

const contents = [
  { id: 'benefits', label: 'Benefits of a mesh lid' },
  { id: 'trade-offs', label: 'Things to consider' },
  { id: 'choosing-mesh', label: 'How to choose a mesh cover' },
]

export function AquariumMeshArticle() {
  return (
    <article className="mx-auto max-w-4xl px-5 py-12 md:py-20">
      <nav aria-label="Breadcrumb" className="mb-8 text-sm text-muted-foreground">
        <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <Link href="/blog" className="transition-colors hover:text-foreground">Blog</Link>
        <span className="mx-2" aria-hidden="true">/</span>
        <span aria-current="page" className="text-foreground">Aquarium care</span>
      </nav>

      <header className="mb-8 flex flex-col gap-5">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Aquarium care guide</p>
        <h1 className="text-4xl font-extrabold leading-[1.08] tracking-tight text-balance md:text-6xl">
          Do Fish Need a Jump Guard? Pros and Cons of an Aquarium Mesh Cover
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-muted-foreground text-pretty">
          A practical look at how a fish tank lid can help protect jump-prone fish, what a mesh aquarium lid changes, and
          how to choose a fish tank cover or aquarium cover that fits your setup.
        </p>
        <p className="text-sm text-muted-foreground">Published <time dateTime="2026-11-25">November 25, 2026</time> · Aquarium care guide</p>
      </header>

      <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
        <Image
          src="/images/feeding-window.png"
          alt="A fitted mesh aquarium lid with an open feeding window above a fish tank"
          fill
          sizes="(max-width: 768px) calc(100vw - 2.5rem), 56rem"
          priority
          className="object-cover"
        />
      </div>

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
          <p>
            Guppies and many other aquarium fish may jump when startled, stressed, or chasing food and tank mates. A
            properly fitted mesh top can help reduce the chance of an escape while keeping the aquarium open to airflow.
            It is not a guarantee, though: the fit, openings, and your fish species all matter.
          </p>

          <section id="benefits" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Benefits of adding a mesh lid
            </h2>
            <ul className="list-disc space-y-3 pl-6 marker:text-primary-text">
              <li>
                <strong className="text-foreground">Helps keep jumpers inside.</strong> A well-fitted fish tank lid can
                act as a physical barrier for fish that launch out of open-top aquariums. Check the edges and any gaps
                around equipment, not just the center panel.
              </li>
              <li>
                <strong className="text-foreground">Keeps the top open to air and light.</strong> Compared with a solid
                panel, mesh allows airflow. Light transmission still depends on the mesh material, thickness, and opening
                size, so consider this if you grow demanding aquatic plants.
              </li>
              <li>
                <strong className="text-foreground">Adds a layer between the tank and its surroundings.</strong> A
                cover may reduce dust, leaves, or insects reaching the water and can make accidental access by pets or
                children less likely. Mesh is not a sealed or child-proof barrier.
              </li>
            </ul>
          </section>

          <section id="trade-offs" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              Things to consider before installing one
            </h2>
            <ul className="list-disc space-y-3 pl-6 marker:text-primary-text">
              <li>
                <strong className="text-foreground">Daily access takes planning.</strong> Feeding, pruning plants,
                catching a fish, or changing water may require opening or lifting part of the cover. A feeding hatch can
                make routine care more convenient.
              </li>
              <li>
                <strong className="text-foreground">Light and viewing angles can change.</strong> Dense or thick mesh
                may reduce light, and the grid is more noticeable when looking down into the tank. Choose a material and
                opening pattern that suits your lighting and viewing preferences.
              </li>
              <li>
                <strong className="text-foreground">Mesh needs occasional cleaning.</strong> Splash, mineral residue,
                algae, and dust can build up. Inspect it regularly and clean it using aquarium-safe methods recommended
                by the manufacturer.
              </li>
            </ul>
          </section>

          <section id="choosing-mesh" className="scroll-mt-24 space-y-4">
            <h2 className="text-2xl font-extrabold leading-tight tracking-tight text-foreground md:text-3xl">
              How to choose a fish tank cover
            </h2>
            <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-primary-text">
              <li>
                <strong className="text-foreground">Match the openings to your fish.</strong> Very small openings can
                collect debris or reduce light; openings that are too large may let small fish or fry pass through, or
                create a place where they can become trapped. For guppy tanks, a 3–5 mm opening can be a starting
                reference, but it is not universal. Check your fish size, fry, and the cover maker&apos;s specifications.
              </li>
              <li>
                <strong className="text-foreground">Choose aquarium-suitable materials.</strong> Look for durable
                mesh and fittings intended for humid aquarium conditions. Untreated metal can corrode; if a metal
                component is used, confirm its grade and suitability with the manufacturer.
              </li>
              <li>
                <strong className="text-foreground">Close the gaps around equipment.</strong> Measure the tank rim and
                plan cutouts for filter outlets, heater cables, and airline tubing. Secure the edges so there are no
                easy escape routes.
              </li>
              <li>
                <strong className="text-foreground">Make feeding and maintenance practical.</strong> A small opening
                or removable section can save you from taking off the entire aquarium cover every time you feed the fish.
              </li>
            </ol>
          </section>

          <aside className="rounded-2xl border border-primary/25 bg-primary/5 p-6 text-foreground">
            <h2 className="text-xl font-extrabold">A quick checklist</h2>
            <p className="mt-2 leading-relaxed">
              Use aquarium-suitable mesh, choose openings for the fish you keep, and seal the edges and equipment gaps.
              Then check that feeding, light, and routine maintenance still work for your setup.
            </p>
          </aside>

          <p>
            The right aquarium lid balances protection with access, airflow, and light. Measure your tank before you buy,
            follow the manufacturer&apos;s installation instructions, and inspect the fit after setup. If you are comparing
            styles, explore the{' '}
            <Link href="/#versions" className="font-semibold text-primary-text underline underline-offset-4">
              BESEGEM fish tank lid options
            </Link>
            .
          </p>

          <section aria-labelledby="related-guides-title" className="rounded-2xl border border-border bg-card p-6">
            <h2 id="related-guides-title" className="text-xl font-extrabold text-foreground">Related aquarium guides</h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li><Link href="/blog/why-do-fish-jump-out-of-aquariums.html" className="font-semibold text-primary-text underline underline-offset-4">Why fish jump out of aquariums</Link></li>
              <li><Link href="/blog/how-to-measure-an-aquarium-for-a-mesh-lid.html" className="font-semibold text-primary-text underline underline-offset-4">How to measure an aquarium for a mesh lid</Link></li>
              <li><Link href="/products/magnetic-aquarium-mesh-lid" className="font-semibold text-primary-text underline underline-offset-4">BESEGEM magnetic aquarium mesh lid product guide</Link></li>
            </ul>
          </section>
        </div>

      </div>
    </article>
  )
}
