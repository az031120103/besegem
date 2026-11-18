import Image from 'next/image'

const steps = [
  { title: '量内沿', body: '用卷尺量出鱼缸玻璃内沿的长与宽，标出过滤器、管路的位置。' },
  { title: '放网面', body: '把裁好的网平铺在缸口，网边搭在玻璃沿上。' },
  { title: '扣磁条', body: '外磁条贴住缸外壁，内磁条隔着网“啪”地吸上，四边完成。' },
  { title: '掀一角', body: '喂食或维护时，拉开任意一条内磁条即可，放回自动对位。' },
]

export function InstallSteps() {
  return (
    <section id="install" className="scroll-mt-16 bg-secondary">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-24">
        <Image
          src="/images/install.png"
          alt="一只手掀起磁吸防跳网的一角，露出喂食空间"
          width={1024}
          height={1024}
          className="order-last aspect-square w-full rounded-2xl object-cover md:order-first"
        />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">
              一分钟装好，不需要任何工具。
            </h2>
            <p className="leading-relaxed text-muted-foreground">不用停机、不用放水，鱼缸照常运转。</p>
          </div>
          <ol className="flex flex-col">
            {steps.map((s, i) => (
              <li key={s.title} className="flex gap-5 border-t border-foreground/10 py-5 last:border-b">
                <span className="font-mono text-sm text-accent" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex flex-col gap-1">
                  <h3 className="font-bold">{s.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
