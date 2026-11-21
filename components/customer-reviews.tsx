import Image from 'next/image'
import { Star } from 'lucide-react'

const textReviews = [
  {
    name: 'CG.',
    title: 'NO PROBLEM ASEMBLE EASY.',
    quote: 'AWESOME LOVE IT.',
    date: 'November 4, 2026',
    verified: true,
  },
  {
    name: 'Caitlyn sager',
    title: 'One of the better tank lids I’ve had, great price',
    quote:
      'Pretty simple to put together, could be difficult for some but very very good tank lid, very easy to cut down to fit any filters or hoses. One of the better simple lids I’ve had.',
    date: 'August 20, 2026',
    verified: true,
  },
  {
    name: 'KaiCie',
    title: 'Great for aquatic frogs and betas',
    quote:
      'This magnetic fish tank cover is one of the easiest aquarium accessories I’ve installed. The magnetic design makes setup quick and simple, and it can be adjusted to fit a wide variety of tank sizes and configurations.\n\nIt’s especially useful for keeping aquatic frogs and jumping fish safely inside the aquarium while still allowing good airflow and visibility. The materials feel durable, and it creates a secure barrier without looking bulky. Overall, this is a fantastic aquarium cover that offers flexibility, convenience, and peace of mind.',
    date: 'June 10, 2026',
    verified: false,
    vine: true,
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
    <div className="flex gap-0.5" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className="size-4 fill-accent text-accent" aria-hidden="true" />
      ))}
    </div>
  )
}

export function CustomerReviews() {
  return (
    <section id="reviews" className="scroll-mt-16 border-t border-border bg-secondary/50">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:py-28">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">Amazon customer reviews</p>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-balance md:text-5xl">
              Real setups. Real feedback.
            </h2>
            <p className="leading-relaxed text-muted-foreground text-pretty">
              A few helpful words from Amazon customers, plus one customer-shared photo review.
            </p>
          </div>
          <a
            href="https://www.amazon.com/product-reviews/B0H97H9M92"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center justify-center rounded-full border border-foreground/20 px-5 py-3 font-medium transition-colors hover:bg-background"
          >
            See reviews on Amazon
          </a>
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
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-primary">Buyer photo review</span>
              <blockquote className="text-base leading-relaxed text-muted-foreground">
                “Works great its pretty easy it works on any tank its a easy peel and stick”
              </blockquote>
            </div>
            <div className="flex flex-col gap-1 border-t border-border pt-4 text-sm">
              <span className="font-semibold">lumberfoot</span>
              <span className="text-muted-foreground">Amazon customer review with buyer photos</span>
            </div>
          </div>
        </article>

        <div className="grid gap-4 md:grid-cols-3">
          {textReviews.map((review) => (
            <article key={review.name} className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 md:p-6">
              <div className="flex items-center justify-between gap-3">
                <FiveStars />
                <span className="text-xs text-muted-foreground">{review.date}</span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-bold leading-snug">{review.title}</h3>
                <blockquote className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
                  “{review.quote}”
                </blockquote>
              </div>
              <div className="mt-auto flex flex-col gap-1 border-t border-border pt-4 text-sm">
                <span className="font-semibold">{review.name}</span>
                {review.verified && <span className="text-xs font-medium text-primary">Verified Purchase · Amazon</span>}
                {review.vine && <span className="text-xs font-medium text-primary">Amazon Vine review</span>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
