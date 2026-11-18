import { Plus } from 'lucide-react'

const faqs = [
  {
    q: '磁力会不会夹碎玻璃或刮花缸壁？',
    a: '磁条外覆 1 mm 硅胶套，吸力经过分段设计，均匀分布在整条边上，不会形成点压力。超白缸、普通浮法玻璃都可放心使用。',
  },
  {
    q: '亚克力缸、带塑料包边的缸能用吗？',
    a: '亚克力缸可以，厚度在 4–12 mm 之间即可。带塑料上框的鱼缸，请在下单时告知包边宽度，我们会改用卡扣式边条。',
  },
  {
    q: '网面会影响水草生长吗？',
    a: '黑色细丝网透光率约 85%，对大多数水草的光照影响极小。如果是高光需求的有茎草缸，可以把灯稍微调亮 10%。',
  },
  {
    q: '过滤器、加热棒的管路怎么处理？',
    a: '在报价后联系客服，告诉我们管路位置与粗细，我们会在网面上预留缺口并做包边，避免钢丝毛刺。',
  },
  {
    q: '尺寸量错了怎么办？',
    a: '收货 7 天内，因尺寸误差导致无法安装，可免费重新裁切一次，只需寄回原网。',
  },
]

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-16 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-[1fr_2fr] md:py-24">
        <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">常见问题</h2>
        <div className="flex flex-col">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-border py-5 first:border-t">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus className="size-5 shrink-0 text-primary transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="pt-3 leading-relaxed text-muted-foreground text-pretty">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
