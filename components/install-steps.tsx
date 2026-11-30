import Image from 'next/image'

const steps = [
  {
    title: 'Stick the magnetic strip',
    body: 'Clean and dry the tank rim, then attach the adhesive magnetic strip along the top edge.',
  },
  {
    title: 'Snap on the grooved strip',
    body: 'Place the grooved magnetic strip on top. It locks onto the adhesive strip by itself.',
  },
  {
    title: 'Lay and lock the mesh',
    body: 'Cover the tank with the mesh and press the plastic strip into the groove to hold it tight.',
  },
  {
    title: 'Add corners and trim',
    body: 'Fit the 4 corner buckles, then trim off any extra mesh for a clean edge.',
  },
]

export function InstallSteps() {
  return (
    <section id="install" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-24">
        <Image
          src="/images/install.png"
          alt="A hand lifting the corner of a magnetic mesh aquarium cover"
          width={1024}
          height={1024}
          sizes="(max-width: 768px) calc(100vw - 2.5rem), 48vw"
          className="order-last aspect-square w-full rounded-2xl object-cover md:order-first"
        />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              Install it once. Lift it anytime.
            </h2>
            <p className="leading-relaxed text-muted-foreground">
              This magnetic fish tank cover installs without drilling. Use scissors to trim the aquarium lid to your
              tank shape while filtration keeps running.
            </p>
          </div>
          <ol className="flex flex-col">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-t border-foreground/10 py-5 last:border-b">
                <span className="font-mono text-sm text-primary-text" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
