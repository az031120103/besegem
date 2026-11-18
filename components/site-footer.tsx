export function SiteFooter() {
  return (
    <footer className="bg-foreground text-background">
      <div className="mesh h-3 w-full text-background/15" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-16">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-xl text-3xl font-black leading-tight text-balance md:text-4xl">
            给鱼留一片水面，也留一道防线。
          </p>
          <a
            href="#quote"
            className="rounded-full bg-accent px-6 py-3 font-medium text-accent-foreground transition-opacity hover:opacity-90"
          >
            现在定制
          </a>
        </div>
        <div className="flex flex-col gap-4 border-t border-background/15 pt-6 text-sm text-background/70 md:flex-row md:justify-between">
          <p>栖网 · 鱼缸磁吸防跳网</p>
          <p>客服微信：qiwang-aqua · 工作日 9:00–21:00</p>
        </div>
      </div>
    </footer>
  )
}
