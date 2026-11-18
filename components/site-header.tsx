const links = [
  { href: '#why', label: '为什么跳缸' },
  { href: '#features', label: '产品细节' },
  { href: '#install', label: '安装' },
  { href: '#faq', label: '常见问题' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a href="#" className="flex items-center gap-2" aria-label="栖网首页">
          <span className="mesh size-7 rounded-md bg-primary text-primary-foreground/40" aria-hidden="true" />
          <span className="text-lg font-black tracking-wide">栖网</span>
        </a>
        <nav aria-label="页面导航" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm text-muted-foreground">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#quote"
          className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
        >
          按尺寸报价
        </a>
      </div>
    </header>
  )
}
