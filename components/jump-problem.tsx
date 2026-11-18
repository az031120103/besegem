const jumpers = [
  { name: '斗鱼', note: '受惊或求偶时会猛冲水面' },
  { name: '灯科鱼', note: '换水后水质波动易集体跃出' },
  { name: '虾虎 / 鳉鱼', note: '天性好跳，夜间尤甚' },
  { name: '异型 / 鳗类', note: '能沿缸壁攀爬出逃' },
  { name: '观赏虾', note: '新入缸时常翻出缸沿' },
  { name: '龙鱼', note: '体型大、跳得高，普通盖板挡不住' },
]

export function JumpProblem() {
  return (
    <section id="why" className="scroll-mt-16 bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[1fr_1.3fr] md:py-24">
        <div className="flex flex-col gap-5">
          <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">
            早上醒来，在地板上找到它。
          </h2>
          <p className="leading-relaxed text-primary-foreground/80 text-pretty">
            跳缸是开放式草缸、裸缸最常见的意外。普通玻璃盖板会挡光、积水雾、妨碍二氧化碳与氧气交换，于是很多人干脆不盖——直到出事。
          </p>
          <p className="leading-relaxed text-primary-foreground/80 text-pretty">
            防跳网的思路很简单：保留开放缸的通透，只拦住那一跳。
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
