'use client'

import { useId, useState } from 'react'
import { Check, Copy } from 'lucide-react'

const MESH_OPTIONS = [
  { id: '2mm', label: '2 mm 网孔', hint: '适合成鱼、斗鱼、虾虎', pricePerSqm: 80 },
  { id: '1mm', label: '1 mm 网孔', hint: '适合幼鱼、观赏虾', pricePerSqm: 110 },
] as const

const FRAME_PRICE_PER_M = 22
const BASE_FEE = 19
const FEED_DOOR_PRICE = 15
const MIN_CM = 20
const MAX_CM = 240

function clamp(n: number) {
  if (Number.isNaN(n)) return MIN_CM
  return Math.min(MAX_CM, Math.max(MIN_CM, n))
}

export function SizeQuote() {
  const [length, setLength] = useState(60)
  const [width, setWidth] = useState(35)
  const [meshId, setMeshId] = useState<(typeof MESH_OPTIONS)[number]['id']>('2mm')
  const [feedDoor, setFeedDoor] = useState(false)
  const [copied, setCopied] = useState(false)
  const lengthId = useId()
  const widthId = useId()

  const mesh = MESH_OPTIONS.find((m) => m.id === meshId) ?? MESH_OPTIONS[0]
  const l = clamp(length)
  const w = clamp(width)
  const area = (l * w) / 10000
  const perimeter = (2 * (l + w)) / 100
  const total = Math.ceil(
    BASE_FEE + area * mesh.pricePerSqm + perimeter * FRAME_PRICE_PER_M + (feedDoor ? FEED_DOOR_PRICE : 0),
  )

  const summary = `栖网定制：内沿 ${l} × ${w} cm，${mesh.label}${feedDoor ? '，加喂食门' : ''}，预估 ¥${total}`

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  const previewRatio = w / l

  return (
    <section id="quote" className="scroll-mt-16">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-20 md:py-28">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="text-3xl font-black leading-tight text-balance md:text-4xl">输入鱼缸尺寸，马上知道多少钱。</h2>
          <p className="leading-relaxed text-muted-foreground">
            {`尺寸填玻璃内沿，单位厘米，支持 ${MIN_CM}–${MAX_CM} cm。价格含网面、四边磁条与包邮。`}
          </p>
        </div>

        <div className="grid gap-8 rounded-2xl border border-border bg-card p-6 md:grid-cols-[1.1fr_1fr] md:p-10">
          <form className="flex flex-col gap-7" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label htmlFor={lengthId} className="text-sm font-medium">
                  长（cm）
                </label>
                <input
                  id={lengthId}
                  type="number"
                  inputMode="numeric"
                  min={MIN_CM}
                  max={MAX_CM}
                  value={length}
                  onChange={(e) => setLength(Number(e.target.value))}
                  onBlur={() => setLength(clamp(length))}
                  className="h-12 rounded-lg border border-input bg-background px-4 font-mono text-lg focus-visible:outline-2 focus-visible:outline-ring"
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={widthId} className="text-sm font-medium">
                  宽（cm）
                </label>
                <input
                  id={widthId}
                  type="number"
                  inputMode="numeric"
                  min={MIN_CM}
                  max={MAX_CM}
                  value={width}
                  onChange={(e) => setWidth(Number(e.target.value))}
                  onBlur={() => setWidth(clamp(width))}
                  className="h-12 rounded-lg border border-input bg-background px-4 font-mono text-lg focus-visible:outline-2 focus-visible:outline-ring"
                />
              </div>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="mb-2 text-sm font-medium">网孔规格</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {MESH_OPTIONS.map((m) => (
                  <label
                    key={m.id}
                    className="flex cursor-pointer flex-col gap-1 rounded-lg border border-input bg-background p-4 transition-colors has-[:checked]:border-primary has-[:checked]:bg-secondary has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ring"
                  >
                    <input
                      type="radio"
                      name="mesh"
                      value={m.id}
                      checked={meshId === m.id}
                      onChange={() => setMeshId(m.id)}
                      className="sr-only"
                    />
                    <span className="font-bold">{m.label}</span>
                    <span className="text-xs text-muted-foreground">{m.hint}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <label className="flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={feedDoor}
                onChange={(e) => setFeedDoor(e.target.checked)}
                className="size-5 accent-primary"
              />
              <span>
                加装磁吸喂食门 <span className="text-muted-foreground">{`（+¥${FEED_DOOR_PRICE}）`}</span>
              </span>
            </label>
          </form>

          <div className="flex flex-col justify-between gap-6 rounded-xl bg-primary p-6 text-primary-foreground">
            <div className="flex flex-col gap-4">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary-foreground/70">俯视预览</p>
              <div className="flex aspect-[16/10] items-center justify-center">
                <div
                  className="mesh relative border-4 border-foreground text-primary-foreground/30 transition-all duration-300"
                  style={
                    previewRatio <= 0.625
                      ? { width: '100%', height: `${(previewRatio / 0.625) * 100}%` }
                      : { height: '100%', width: `${(0.625 / previewRatio) * 100}%` }
                  }
                  role="img"
                  aria-label={`鱼缸俯视示意，长 ${l} 厘米，宽 ${w} 厘米`}
                >
                  {feedDoor && (
                    <span className="absolute top-2 right-2 size-1/5 rounded-sm border-2 border-accent" aria-hidden="true" />
                  )}
                </div>
              </div>
              <p className="font-mono text-sm text-primary-foreground/80">
                {`${l} × ${w} cm · 网面 ${area.toFixed(2)} m² · 磁条 ${perimeter.toFixed(2)} m`}
              </p>
            </div>

            <div className="flex flex-col gap-4 border-t border-primary-foreground/20 pt-5">
              <div className="flex items-baseline justify-between" aria-live="polite">
                <span className="text-sm text-primary-foreground/80">预估价格</span>
                <span className="font-mono text-4xl font-medium">{`¥${total}`}</span>
              </div>
              <button
                type="button"
                onClick={copySummary}
                className="flex h-12 items-center justify-center gap-2 rounded-full bg-accent font-medium text-accent-foreground transition-opacity hover:opacity-90"
              >
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? '已复制，发给客服即可下单' : '复制尺寸，联系客服下单'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
