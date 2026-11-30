import Image from 'next/image'
import { Star } from 'lucide-react'

const textReviews = [
  {
    name: 'CG.',
    title: 'NO PROBLEM ASEMBLE EASY.',
    quote: 'AWESOME LOVE IT.',
  },
  {
    name: 'Caitlyn sager',
    title: 'One of the better tank lids I’ve had, great price',
    quote:
      'Pretty simple to put together, could be difficult for some but very very good tank lid, very easy to cut down to fit any filters or hoses. One of the better simple lids I’ve had.',
  },
  {
    name: 'KaiCie',
    title: 'Great for aquatic frogs and betas',
    quote:
      'This magnetic fish tank cover is one of the easiest aquarium accessories I’ve installed. The magnetic design makes setup quick and simple, and it can be adjusted to fit a wide variety of tank sizes and configurations.\n\nIt’s especially useful for keeping aquatic frogs and jumping fish safely inside the aquarium while still allowing good airflow and visibility. The materials feel durable, and it creates a secure barrier without looking bulky. Overall, this is a fantastic aquarium cover that offers flexibility, convenience, and peace of mind.',
    freeProduct: true,
  },
]

const buyerPhotos = [
  {
    src: '/images/buyer-review-1.jpeg',
    alt: 'Buyer photo showing the mesh cover fitted on an aquarium corner',
  },
  {
    src: '/images/buyer-review-2.jpeg',
    alt: 'Buyer photo showing the mesh cover fitted around aquarium cables',
  },
  {
    src: '/images/buyer-review-3.jpeg',
    alt: 'Buyer photo showing a full aquarium with the mesh cover installed',
  },
]

function FiveStars() {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="size-4 fill-accent text-accent" aria-hidden="true" />
      ))}
    </div>
  )
}

function ReviewerAvatar({ name }: { name: string }) {
  const hue = Array.from(name).reduce((value, character) => value + character.charCodeAt(0), 0) % 360
  const cleanName = name.replace(/\.$/, '').trim()
  const nameParts = cleanName.split(/\s+/)
  const initials = (nameParts.length > 1 ? nameParts.map((part) => part[0]).slice(0, 2).join('') : cleanName.slice(0, 2)).toUpperCase()

  return (
    <span
      aria-hidden="true"
      className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-bold"
      style={{ backgroundColor: `hsl(${hue} 75% 90%)`, color: `hsl(${hue} 50% 30%)` }}
    >
      {initials}
    </span>
  )
}

export function CustomerReviews() {
  return (
    <section id="reviews" className="scroll-mt-16 border-t border-border bg-secondary/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary-text">Customer reviews</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              Real setups. Real feedback.
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              A few helpful words from customers, plus one customer-shared photo review.
            </p>
          </div>
        </div>

        <article className="grid overflow-hidden rounded-2xl border border-border bg-card md:grid-cols-[1.15fr_0.85fr]">
          <div className="grid grid-cols-2 gap-2 p-3 md:p-4">
            {buyerPhotos.map((photo, index) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-xl ${index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[4/3]'}`}
              >
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes="(max-width: 768px) 90vw, 55vw" />
              </div>
            ))}
          </div>
          <div className="flex flex-col justify-center gap-5 p-6 md:p-8">
            <div className="flex flex-col gap-3">
              <blockquote className="text-base leading-relaxed text-muted-foreground">
                “Works great its pretty easy it works on any tank its a easy peel and stick”
              </blockquote>
            </div>
            <div className="flex items-center gap-3 border-t border-border pt-4 text-sm">
              <ReviewerAvatar name="lumberfoot" />
              <span className="font-semibold">lumberfoot</span>
            </div>
          </div>
        </article>

        <div className="grid gap-4 md:grid-cols-3">
          {textReviews.map((review) => (
            <article key={review.name} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <FiveStars />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-bold leading-snug">{review.title}</h3>
                <blockquote className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  “{review.quote}”
                </blockquote>
              </div>
              <div className="mt-auto flex items-center gap-3 border-t border-border pt-4 text-sm">
                <ReviewerAvatar name={review.name} />
                <div className="flex flex-col gap-1">
                  <span className="font-semibold">{review.name}</span>
                  {review.freeProduct && (
                    <span className="text-xs text-muted-foreground">Received a free product for this review</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
