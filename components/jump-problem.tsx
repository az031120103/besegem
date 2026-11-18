const jumpers = [
  { name: 'Bettas', note: 'Leap at the surface when startled or chasing food.' },
  { name: 'Tetras & rasboras', note: 'Can bolt out together after a water change.' },
  { name: 'Gobies & killifish', note: 'Natural jumpers, especially at night.' },
  { name: 'Hatchetfish', note: 'Built to launch out of the water.' },
  { name: 'Plecos & eels', note: 'Climb the glass and slip over the rim.' },
  { name: 'Shrimp', note: 'Often crawl out when newly added to a tank.' },
]

export function JumpProblem() {
  return (
    <section id="why" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
            Nobody wants to find their fish on the floor.
          </h2>
          <p className="leading-relaxed text-primary-foreground/80 text-pretty">
            Jumping is one of the most common ways fish are lost from open-top tanks. Hard glass or plastic lids block
            light, fog up, and fish that hit them can hurt their heads. So a lot of people leave the tank uncovered.
          </p>
          <p className="leading-relaxed text-primary-foreground/80 text-pretty">
            A soft mesh cover keeps the tank open and helps prevent fish from jumping out.
          </p>
        </div>
        <ul className="grid gap-px overflow-hidden rounded-xl bg-primary-foreground/15 sm:grid-cols-2">
          {jumpers.map((j) => (
            <li key={j.name} className="flex flex-col gap-1 bg-primary p-5">
              <span className="text-lg font-bold">{j.name}</span>
              <span className="text-sm leading-relaxed text-primary-foreground/70">{j.note}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
