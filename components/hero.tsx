import Image from 'next/image'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pt-12 pb-16 md:grid-cols-[1.05fr_1fr] md:pt-20 md:pb-24">
        <div className="flex flex-col gap-6">
          <p className="rise font-mono text-xs uppercase tracking-[0.25em] text-primary">
            Magnetic Anti-Jump Cover
          </p>
          <h1 className="rise text-4xl leading-tight font-black text-balance md:text-6xl md:leading-[1.1]" style={{ animationDelay: '80ms' }}>
            鱼在缸里跳，
            <br />
            <span className="relative inline-block">
              网替你接住。
              <span className="mesh absolute inset-x-0 -bottom-1 h-3 text-accent/60" aria-hidden="true" />
            </span>
          </h1>
          <p className="rise max-w-md text-base leading-relaxed text-muted-foreground text-pretty md:text-lg" style={{ animationDelay: '160ms' }}>
            栖网是一张贴着玻璃沿就位的磁吸防跳网。网面细到几乎看不见，边框靠磁力夹住缸壁，不打孔、不粘胶，喂食时掀开一角即可。
          </p>
          <div className="rise flex flex-wrap items-center gap-3" style={{ animationDelay: '240ms' }}>
            <a
              href="#quote"
              className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
            >
              输入鱼缸尺寸，立即报价
            </a>
            <a
              href="#features"
              className="rounded-full border border-foreground/20 px-6 py-3 font-medium transition-colors hover:bg-secondary"
            >
              看看细节
            </a>
          </div>
          <dl className="rise mt-2 grid max-w-md grid-cols-3 gap-4 border-t border-border pt-6" style={{ animationDelay: '320ms' }}>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">适配玻璃厚度</dt>
              <dd className="font-mono text-lg font-medium">4–12 mm</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">网孔规格</dt>
              <dd className="font-mono text-lg font-medium">1 / 2 mm</dd>
            </div>
            <div className="flex flex-col gap-1">
              <dt className="text-xs text-muted-foreground">透光率</dt>
              <dd className="font-mono text-lg font-medium">≈ 85%</dd>
            </div>
          </dl>
        </div>

        <div className="rise relative" style={{ animationDelay: '200ms' }}>
          <div className="mesh absolute -top-4 -right-4 hidden h-full w-full rounded-2xl text-primary/15 md:block" aria-hidden="true" />
          <Image
            src="/images/hero.png"
            alt="装有磁吸防跳网的水草缸，一条小鱼在网下的水面附近游动"
            width={1024}
            height={1024}
            priority
            className="relative aspect-square w-full rounded-2xl object-cover"
          />
        </div>
      </div>
    </section>
  )
}
