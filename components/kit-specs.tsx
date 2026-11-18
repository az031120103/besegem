const tanks = ['10 gal', '20 gal', '29 gal', '40 gal']

const kit = [
  { qty: '1', item: 'Soft nylon mesh', detail: '37" × 18"' },
  { qty: '1', item: 'Adhesive / grooved magnetic strip set', detail: '110" total' },
  { qty: '1', item: 'Plastic locking strip', detail: 'Holds mesh in the groove' },
  { qty: '4', item: 'Corner buckles', detail: 'For clean, tight corners' },
]

const specs = [
  { label: 'Model', value: 'BESE90001' },
  { label: 'Material', value: 'Nylon mesh' },
  { label: 'Color', value: 'Black' },
  { label: 'Max tank perimeter', value: '110"' },
  { label: 'Warranty', value: '1 year' },
]

export function KitSpecs() {
  return (
    <section id="specs" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              Will it fit my tank?
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              If your tank&apos;s top perimeter is under 110 inches, yes. Add up all four top edges to check. Bow-front,
              curved and diamond tanks work too.
            </p>
          </div>
          <ul className="flex flex-wrap gap-3" aria-label="Common tank sizes that fit">
            {tanks.map((t) => (
              <li key={t} className="rounded-full border border-primary px-5 py-2 font-mono text-sm text-primary">
                {t}
              </li>
            ))}
          </ul>
          <dl className="flex flex-col">
            {specs.map((s) => (
              <div key={s.label} className="flex justify-between gap-4 border-b border-border py-3 first:border-t">
                <dt className="text-muted-foreground">{s.label}</dt>
                <dd className="font-mono">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6 rounded-2xl bg-card p-6 md:p-8">
          <h3 className="text-xl font-extrabold tracking-tight">{"What's in the box"}</h3>
          <ul className="flex flex-col gap-4">
            {kit.map((k) => (
              <li key={k.item} className="flex items-start gap-4">
                <span className="mesh flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary/15">
                  <span className="font-mono text-lg font-medium text-primary">{`×${k.qty}`}</span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold">{k.item}</span>
                  <span className="text-sm text-muted-foreground">{k.detail}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
            The Feeding Window version comes with the same kit, plus a feeding opening built into the mesh.
          </p>
        </div>
      </div>
    </section>
  )
}
