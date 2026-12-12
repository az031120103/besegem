import { Plus } from 'lucide-react'

export const faqs = [
  {
    q: 'Which version should I choose?',
    a: 'For most people, the Feeding Window version. You can feed, dose and drop in tablets without removing the lid. That matters most when you feed every day. Choose the classic version if you keep very tiny fish or shrimp, or want one continuous sheet.',
  },
  {
    q: 'How do I choose the right fish tank lid size?',
    a: 'Choose the aquarium cover size range that fits your tank, then follow the product listing instructions to measure and trim the mesh. Available ranges include 10–20 gallon and 40–75 gallon; larger sizes are planned.'
  },
  {
    q: 'Does it work on bow-front or curved tanks?',
    a: 'Yes. The magnetic strips bend to follow curved and bow-front edges, and you can cut the mesh to any shape, including diamond-shaped tanks.',
  },
  {
    q: 'Will the mesh hurt my fish if they jump?',
    a: 'The soft mesh provides a gentler barrier than a hard lid and may help reduce impact if a fish jumps against it.'
  },
  {
    q: 'Can I still reach into the tank for maintenance?',
    a: 'Yes. The mesh frame lifts off the magnetic strip and snaps back into place when you are done.',
  },
  {
    q: 'Is there a warranty?',
    a: 'Every BESEGEM anti-jump cover comes with a 1-year warranty. Contact us through our contact form if you have any issue.',
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_2fr] md:py-24">
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">Questions</h2>
        <div className="flex flex-col">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  className="size-5 shrink-0 text-primary-text transition-transform group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-3 leading-relaxed text-muted-foreground text-pretty">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
