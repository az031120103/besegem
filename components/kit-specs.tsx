import { AMAZON_SIZE_RANGE_URL } from '@/lib/links'

const sizes = [
  { label: '10–20 gal', status: 'Available', available: true },
  { label: '40–75 gal', status: 'Available', available: true },
  { label: '75–120 gal', status: 'Coming soon', available: false },
  { label: '120–220 gal', status: 'Coming soon', available: false },
]

const kit = [
  { qty: '1', item: 'Soft nylon mesh', detail: 'Cut-to-fit for your aquarium' },
  { qty: '1', item: 'Magnetic strip set', detail: 'Adhesive and grooved strips' },
  { qty: '1', item: 'Plastic locking strip', detail: 'Holds mesh in the groove' },
  { qty: '4', item: 'Corner buckles', detail: 'For clean, tight corners' },
]

const specs = [
  { label: 'Material', value: 'Nylon mesh' },
  { label: 'Color', value: 'Black' },
  { label: 'Versions', value: 'With or without feeding window' },
  { label: 'Warranty', value: '1 year' },
]

export function KitSpecs() {
  return (
    <section id="specs" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Tank sizes</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              A fit for your tank—and room to grow.
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              Choose a size range based on your tank. The mesh is designed to be cut to fit your aquarium shape.
              Measure the outside perimeter before ordering.
            </p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2" aria-label="Available and upcoming aquarium sizes">
            {sizes.map((size) => (
              <li
                key={size.label}
                className={`flex items-center justify-between gap-3 rounded-xl border p-4 ${
                  size.available ? 'border-primary/40 bg-card' : 'border-border bg-secondary/60'
                }`}
              >
                <span className="font-mono text-lg font-semibold">{size.label}</span>
                <span
                  className={`text-xs font-semibold ${size.available ? 'text-primary-text' : 'text-muted-foreground'}`}
                >
                  {size.status}
                </span>
              </li>
            ))}
          </ul>
          <a
            href={AMAZON_SIZE_RANGE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Explore sizes on Amazon
          </a>
          <dl className="flex flex-col">
            {specs.map((spec) => (
              <div key={spec.label} className="flex justify-between gap-4 border-b border-border py-3 first:border-t">
                <dt className="text-muted-foreground">{spec.label}</dt>
                <dd className="text-right font-medium">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="flex flex-col gap-6 rounded-2xl bg-card p-6 md:p-8">
          <h3 className="text-xl font-extrabold tracking-tight">{"What's in the box"}</h3>
          <ul className="flex flex-col gap-4">
            {kit.map((item) => (
              <li key={item.item} className="flex items-start gap-4">
                <span className="mesh flex size-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-primary/15">
                  <span className="font-mono text-lg font-medium text-primary-text">{`×${item.qty}`}</span>
                </span>
                <div className="flex flex-col gap-0.5">
                  <span className="font-bold">{item.item}</span>
                  <span className="text-sm text-muted-foreground">{item.detail}</span>
                </div>
              </li>
            ))}
          </ul>
          <p className="border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
            The Feeding Window version comes with the same kit, plus a built-in opening for easy feeding.
          </p>
        </div>
      </div>
    </section>
  )
}
