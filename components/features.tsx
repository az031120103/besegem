import Image from 'next/image'
import { Magnet, Scissors, Eye, Wind, Feather, Package } from 'lucide-react'

const features = [
  {
    icon: Feather,
    title: 'Soft on impact',
    body: 'Soft mesh helps reduce impact if a fish jumps against it, compared with a hard lid.'
  },
  {
    icon: Magnet,
    title: 'Strong magnetic hold',
    body: 'The adhesive and grooved magnetic strips snap together and stay put. Lift off for maintenance and snap back on.',
  },
  {
    icon: Scissors,
    title: 'Cut to any shape',
    body: 'Trim the mesh and strips to fit. Works on regular, bow-front, curved and diamond-shaped tanks.',
  },
  {
    icon: Eye,
    title: 'Clear viewing',
    body: 'The mesh is very see-through, so your fish, plants and lighting are not hidden.',
  },
  {
    icon: Wind,
    title: 'Fresh air flow',
    body: 'Fine mesh helps keep fish safely inside while still letting air flow through.'
  },
  {
    icon: Package,
    title: 'All-in-one kit',
    body: 'Mesh, magnetic strips, plastic strip and corner buckles are all in the box. Easy for beginners.',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:py-28">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Soft where it matters, strong where it holds.
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            Every BESEGEM aquarium mesh cover pairs a soft, breathable barrier with a magnetic frame—an aquarium lid
            designed to help protect your fish without getting in the way.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <figure className="flex flex-col gap-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl">
              <Image
                src="/images/aquarium-panorama.png"
                alt="Full view of a planted aquarium with fish and a discreet mesh cover"
                fill
                sizes="(max-width: 768px) calc(100vw - 2.5rem), 48vw"
                className="object-cover"
              />
            </div>
            <figcaption className="font-mono text-xs text-muted-foreground">
              Magnetic strip + grooved strip lock the mesh in place
            </figcaption>
          </figure>

          <ul className="grid content-start gap-x-8 gap-y-10 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary-text">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
