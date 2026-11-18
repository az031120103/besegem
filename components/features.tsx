import Image from 'next/image'
import { Magnet, Scissors, SunMedium, Wind, Droplets, ShieldCheck } from 'lucide-react'

const features = [
  {
    icon: Magnet,
    title: '双面磁吸，夹住即固定',
    body: '内外两条钕磁条隔着玻璃互吸，适配 4–12 mm 缸壁，不打孔、不粘胶，拆下不留痕。',
  },
  {
    icon: SunMedium,
    title: '细网几乎隐形',
    body: '0.12 mm 黑色 304 不锈钢丝，透光率约 85%，灯光照下来，网面在视觉里会“消失”。',
  },
  {
    icon: Scissors,
    title: '按毫米裁切',
    body: '每张网按你的鱼缸内沿尺寸裁切，可为过滤器、加热棒、出水口预留缺口。',
  },
  {
    icon: Wind,
    title: '不闷缸，不起雾',
    body: '网面完全透气，二氧化碳与氧气正常交换，告别玻璃盖板的水雾和水垢。',
  },
  {
    icon: Droplets,
    title: '不锈不掉色',
    body: '磁条外覆食品级硅胶套，泡水、喷溅、日常擦拭都不会锈蚀或污染水体。',
  },
  {
    icon: ShieldCheck,
    title: '喂食门可选',
    body: '在网面加一扇小型磁吸翻门，喂食、加液无需整张掀起。',
  },
]

export function Features() {
  return (
    <section id="features" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-14 px-5 py-20 md:py-28">
        <div className="grid items-end gap-8 md:grid-cols-2">
          <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">
            一张网，三层讲究：磁条、网面、裁切。
          </h2>
          <p className="leading-relaxed text-muted-foreground text-pretty">
            我们把防跳网拆成最关键的三件事来做。磁力要稳但不伤玻璃，网面要细但够结实，尺寸要准到能贴合每一条缸沿。
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-[1fr_1.2fr] md:gap-14">
          <figure className="flex flex-col gap-3">
            <Image
              src="/images/magnet-detail.png"
              alt="鱼缸玻璃沿上的黑色磁吸边条夹住细密不锈钢网的特写"
              width={1024}
              height={1024}
              className="aspect-[4/5] w-full rounded-2xl object-cover"
            />
            <figcaption className="font-mono text-xs text-muted-foreground">
              {'内外磁条隔玻璃互吸 · 硅胶包边防刮'}
            </figcaption>
          </figure>

          <ul className="grid content-start gap-x-8 gap-y-10 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex flex-col gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-bold">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
