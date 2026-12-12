#!/usr/bin/env node
// Batch-generate 1000x1500 (2:3) Pinterest infographics for BESEGEM.
//
//   node scripts/generate-pinterest-pins.mjs
//
// Output: output/pinterest-pins/*.png + manifest.md (output/ is
// gitignored; this script is local-only and never runs in production).
//
// Data is parsed from lib/rimless-tanks.ts so sizes always match the
// site. The tank illustration mirrors components/tank-lid-diagram.tsx
// (flush rim, charcoal frame, corner clips, fine honeycomb mesh,
// feeding window). Rasterisation uses sharp, resolved directly if
// installed, otherwise through Next's bundled copy — no extra
// dependency is added to package.json.

import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { createRequire } from 'node:module'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'output', 'pinterest-pins')

async function loadSharp() {
  try {
    return (await import('sharp')).default
  } catch {
    const require = createRequire(path.join(root, 'package.json'))
    const nextRequire = createRequire(require.resolve('next/package.json'))
    return nextRequire('sharp')
  }
}

// ---------------------------------------------------------------- data

async function loadData() {
  const src = await readFile(path.join(root, 'lib', 'rimless-tanks.ts'), 'utf8')

  const brands = {}
  const brandBlocks = src.split(/slug: '([a-z-]+)',\s*\n\s*name: '([^']+)'/).slice(1)
  for (let i = 0; i < brandBlocks.length; i += 3) {
    const [, slug, name, body] = [null, brandBlocks[i], brandBlocks[i + 1], brandBlocks[i + 2]]
    const models = [...body.matchAll(
      /\{ model: '([^']+)', lengthCm: ([\d.]+), widthCm: ([\d.]+), gallons: ([\d.]+), litres: ([\d.]+), glassThicknessMm: ([\d.]+) \}/g,
    )].map((m) => ({
      model: m[1],
      lengthCm: +m[2],
      widthCm: +m[3],
      gallons: +m[4],
      litres: +m[5],
      glassThicknessMm: +m[6],
    }))
    if (models.length) brands[slug] = { slug, name, models }
  }

  const sizes = [...src.matchAll(
    /slug: '([a-z0-9-]+)',\s*\n\s*title: '([^']+)',[\s\S]*?typicalLengthCm: ([\d.]+),\s*\n\s*typicalWidthCm: ([\d.]+),/g,
  )].map((m) => ({ slug: m[1], title: m[2], lengthCm: +m[3], widthCm: +m[4] }))

  if (!brands.ada || !brands.uns || !brands.waterbox || sizes.length < 10) {
    throw new Error('Failed to parse lib/rimless-tanks.ts — data shape changed?')
  }
  return { brands, sizes }
}

// ------------------------------------------------------------ svg utils

const W = 1000
const H = 1500
const M = 64 // page margin
const ORANGE = '#FF5A1F'
const BG = '#17181D'
const CARD = '#212329'
const BORDER = '#34373F'
const TEXT = '#F4F4F5'
const MUTED = '#A8ABB5'
const FONT = "Inter, 'Noto Sans', 'DejaVu Sans', sans-serif"

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

function wrap(text, maxWidth, fontSize, weight = 400) {
  const charW = fontSize * (weight >= 700 ? 0.56 : 0.51)
  const maxChars = Math.max(4, Math.floor(maxWidth / charW))
  const lines = []
  let line = ''
  for (const word of String(text).split(/\s+/)) {
    if (line && (line + ' ' + word).length > maxChars) {
      lines.push(line)
      line = word
    } else {
      line = line ? line + ' ' + word : word
    }
  }
  if (line) lines.push(line)
  return lines
}

function textBlock(text, x, y, { size = 30, weight = 400, fill = TEXT, width = W - 2 * M, lh = 1.32, anchor = 'start' } = {}) {
  const lines = wrap(text, width, size, weight)
  const tspans = lines
    .map((l, i) => `<tspan x="${x}" dy="${i === 0 ? 0 : size * lh}">${esc(l)}</tspan>`)
    .join('')
  return {
    svg: `<text x="${x}" y="${y}" font-family="${FONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${tspans}</text>`,
    height: lines.length * size * lh,
    lines: lines.length,
  }
}

function header(kicker, title, subtitle) {
  let y = 108
  let svg = `<text x="${M}" y="${y}" font-family="${FONT}" font-size="25" font-weight="700" letter-spacing="4" fill="${ORANGE}">${esc(kicker.toUpperCase())}</text>`
  y += 30
  const t = textBlock(title, M, y + 58, { size: 62, weight: 800, lh: 1.14 })
  svg += t.svg
  y += 58 + t.height
  if (subtitle) {
    const s = textBlock(subtitle, M, y + 16, { size: 29, fill: MUTED, lh: 1.4 })
    svg += s.svg
    y += 16 + s.height
  }
  svg += `<rect x="${M}" y="${y + 26}" width="88" height="7" rx="3.5" fill="${ORANGE}"/>`
  return { svg, y: y + 72 }
}

function page(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <pattern id="bggrid" width="44" height="44" patternUnits="userSpaceOnUse">
      <path d="M44 0H0V44" fill="none" stroke="#23252C" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="${BG}"/>
  <rect width="${W}" height="${H}" fill="url(#bggrid)"/>
  ${body}
  <text x="${M}" y="${H - 56}" font-family="${FONT}" font-size="27" font-weight="700" fill="${TEXT}">BESEGEM</text>
  <text x="${W - M}" y="${H - 56}" font-family="${FONT}" font-size="27" fill="${MUTED}" text-anchor="end">besegem.com</text>
</svg>`
}

function card(x, y, w, h, fill = CARD) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="22" fill="${fill}" stroke="${BORDER}" stroke-width="1.5"/>`
}

// Table with wrapped cells. cols: [{title, width, align, accent}]
function table(x, y, cols, rows, { headerH = 64, rowH = 92, fontSize = 27 } = {}) {
  const totalW = cols.reduce((s, c) => s + c.width, 0)
  let svg = card(x, y, totalW, headerH + rows.length * rowH)
  let cx = x
  for (const col of cols) {
    if (col.accent) {
      const right = x + totalW
      const bottom = y + headerH + rows.length * rowH
      svg += `<path d="M${cx} ${y} H${right - 22} Q${right} ${y} ${right} ${y + 22} V${bottom - 22} Q${right} ${bottom} ${right - 22} ${bottom} H${cx} Z" fill="${ORANGE}" opacity="0.14"/>`
    }
    const t = textBlock(col.title, col.align === 'center' ? cx + col.width / 2 : cx + 24, y + 42, {
      size: 26, weight: 700, width: col.width - 36, anchor: col.align === 'center' ? 'middle' : 'start',
      fill: col.accent ? ORANGE : TEXT,
    })
    svg += t.svg
    cx += col.width
  }
  rows.forEach((row, ri) => {
    const ry = y + headerH + ri * rowH
    svg += `<line x1="${x + 20}" y1="${ry}" x2="${x + totalW - 20}" y2="${ry}" stroke="${BORDER}" stroke-width="1.5"/>`
    let ccx = x
    row.forEach((cell, ci) => {
      const col = cols[ci]
      const isLabel = ci === 0
      const t = textBlock(cell, col.align === 'center' ? ccx + col.width / 2 : ccx + 24, ry + rowH / 2 + fontSize * 0.36 - (wrap(cell, col.width - 36, fontSize, isLabel ? 700 : 400).length - 1) * fontSize * 0.66, {
        size: fontSize, weight: isLabel || col.accent ? 700 : 400, width: col.width - 36,
        anchor: col.align === 'center' ? 'middle' : 'start',
        fill: isLabel ? TEXT : col.accent ? TEXT : MUTED,
      })
      svg += t.svg
      ccx += col.width
    })
  })
  return { svg, height: headerH + rows.length * rowH }
}

// Isometric tank + mesh lid, mirroring components/tank-lid-diagram.tsx.
function tankDiagram(cx, cy, boxW, lengthCm, widthCm, id) {
  const cos = Math.cos(Math.PI / 6)
  const sin = 0.5
  const heightCm = widthCm * 0.72
  const proj = (x, y, z) => [(x - y) * cos, (x + y) * sin - z]
  const corners = [
    proj(0, 0, heightCm), proj(lengthCm, 0, heightCm),
    proj(lengthCm, widthCm, heightCm), proj(0, widthCm, heightCm),
    proj(0, widthCm, 0), proj(lengthCm, widthCm, 0), proj(lengthCm, 0, 0),
  ]
  const xs = corners.map((p) => p[0])
  const ys = corners.map((p) => p[1])
  const scale = boxW / (Math.max(...xs) - Math.min(...xs))
  const ox = cx - ((Math.max(...xs) + Math.min(...xs)) / 2) * scale
  const oy = cy - ((Math.max(...ys) + Math.min(...ys)) / 2) * scale
  const P = (x, y, z) => {
    const [px, py] = proj(x, y, z)
    return `${(ox + px * scale).toFixed(1)},${(oy + py * scale).toFixed(1)}`
  }
  const poly = (pts, attrs) => `<polygon points="${pts.join(' ')}" ${attrs}/>`
  const frame = Math.min(3, Math.max(1.4, widthCm * 0.06))
  const winL = Math.min(20, Math.max(9, widthCm * 0.55))
  const winW = Math.min(12, Math.max(5.5, widthCm * 0.32))
  const wx = (lengthCm - winL) / 2
  const wy = (widthCm - winW) / 2
  const clip = Math.min(6, Math.max(3, widthCm * 0.14))
  const clipW = 1.6
  const clips = [
    [[0, 0], [clip, 0], [clip, clipW], [clipW, clipW], [clipW, clip], [0, clip]],
    [[lengthCm, 0], [lengthCm - clip, 0], [lengthCm - clip, clipW], [lengthCm - clipW, clipW], [lengthCm - clipW, clip], [lengthCm, clip]],
    [[lengthCm, widthCm], [lengthCm - clip, widthCm], [lengthCm - clip, widthCm - clipW], [lengthCm - clipW, widthCm - clipW], [lengthCm - clipW, widthCm - clip], [lengthCm, widthCm - clip]],
    [[0, widthCm], [clip, widthCm], [clip, widthCm - clipW], [clipW, widthCm - clipW], [clipW, widthCm - clip], [0, widthCm - clip]],
  ]
  return `
  <defs>
    <pattern id="mesh-${id}" width="7.205" height="6.24" patternUnits="userSpaceOnUse" patternTransform="scale(1.7 0.98)">
      <path d="M0-2.08L1.801-1.04V1.04L0 2.08L-1.801 1.04V-1.04ZM3.603-2.08L5.404-1.04V1.04L3.603 2.08L1.801 1.04V-1.04ZM1.801 1.04L3.603 2.08V4.16L1.801 5.2L0 4.16V2.08ZM5.404 1.04L7.205 2.08V4.16L5.404 5.2L3.603 4.16V2.08Z"
        fill="none" stroke="#8E939E" stroke-opacity="0.75" stroke-width="0.55" stroke-linejoin="round"/>
    </pattern>
    <mask id="frame-${id}">
      ${poly([P(0, 0, heightCm), P(lengthCm, 0, heightCm), P(lengthCm, widthCm, heightCm), P(0, widthCm, heightCm)], 'fill="#fff"')}
      ${poly([P(frame, frame, heightCm), P(lengthCm - frame, frame, heightCm), P(lengthCm - frame, widthCm - frame, heightCm), P(frame, widthCm - frame, heightCm)], 'fill="#000"')}
    </mask>
  </defs>
  ${poly([P(0, widthCm, heightCm), P(lengthCm, widthCm, heightCm), P(lengthCm, widthCm, 0), P(0, widthCm, 0)], 'fill="#BAE6FD" fill-opacity="0.20" stroke="#7DD3FC" stroke-opacity="0.5" stroke-width="2" stroke-linejoin="round"')}
  ${poly([P(lengthCm, 0, heightCm), P(lengthCm, widthCm, heightCm), P(lengthCm, widthCm, 0), P(lengthCm, 0, 0)], 'fill="#E0F2FE" fill-opacity="0.14" stroke="#7DD3FC" stroke-opacity="0.5" stroke-width="2" stroke-linejoin="round"')}
  ${poly([P(1.5, 1.5, heightCm - 2.5), P(lengthCm - 1.5, 1.5, heightCm - 2.5), P(lengthCm - 1.5, widthCm - 1.5, heightCm - 2.5), P(1.5, widthCm - 1.5, heightCm - 2.5)], 'fill="#2DD4BF" fill-opacity="0.16" stroke="#2DD4BF" stroke-opacity="0.4" stroke-width="1.5" stroke-linejoin="round"')}
  ${poly([P(0, 0, heightCm), P(lengthCm, 0, heightCm), P(lengthCm, widthCm, heightCm), P(0, widthCm, heightCm)], `fill="#3F3F46" stroke="#52525B" stroke-width="2.5" stroke-linejoin="round" mask="url(#frame-${id})"`)}
  ${poly([P(frame, frame, heightCm), P(lengthCm - frame, frame, heightCm), P(lengthCm - frame, widthCm - frame, heightCm), P(frame, widthCm - frame, heightCm)], `fill="url(#mesh-${id})" stroke="#52525B" stroke-width="1.5" stroke-linejoin="round"`)}
  ${clips.map((c) => poly(c.map(([x, y]) => P(x, y, heightCm)), 'fill="#52525B" stroke="#8E939E" stroke-width="1" stroke-linejoin="round"')).join('\n  ')}
  ${poly([P(wx, wy, heightCm), P(wx + winL, wy, heightCm), P(wx + winL, wy + winW, heightCm), P(wx, wy + winW, heightCm)], `fill="url(#mesh-${id})" stroke="${ORANGE}" stroke-width="3" stroke-linejoin="round"`)}`
}

function bulletList(items, x, y, width, { size = 29, gap = 26 } = {}) {
  let svg = ''
  let cy = y
  for (const item of items) {
    const [title, body] = Array.isArray(item) ? item : [item, null]
    svg += `<circle cx="${x + 9}" cy="${cy - size * 0.32}" r="7" fill="${ORANGE}"/>`
    const t = textBlock(title, x + 40, cy, { size, weight: 700, width: width - 40, lh: 1.3 })
    svg += t.svg
    cy += t.height
    if (body) {
      const b = textBlock(body, x + 40, cy + 4, { size: size - 3, fill: MUTED, width: width - 40, lh: 1.38 })
      svg += b.svg
      cy += 4 + b.height
    }
    cy += gap
  }
  return { svg, height: cy - y }
}

// ---------------------------------------------------------------- pins

function pinComparisonTable() {
  const head = header('Lid comparison', 'Glass Lid vs. Acrylic vs. Magnetic Mesh Lid',
    'Four things that decide whether your rimless tank stays clear, cool and jump-proof.')
  const cols = [
    { title: '', width: 252 },
    { title: 'Glass', width: 190, align: 'center' },
    { title: 'Acrylic', width: 190, align: 'center' },
    { title: 'Magnetic Mesh', width: 240, align: 'center', accent: true },
  ]
  const rows = [
    ['Light for plants', 'High, algae film builds', 'Yellows over time', 'High — fine mesh, no film'],
    ['Airflow & cooling', 'Poor — traps heat', 'Poor — traps heat', 'Excellent — open weave'],
    ['Cutouts for pipes', 'Hard — glazier needed', 'DIY saw, can crack', 'Easy — trim with scissors'],
    ['Jump safety', 'Good if it fits flush', 'Warps, gaps open up', 'Sealed magnetic edge'],
  ]
  const t = table(M, head.y + 16, cols, rows, { rowH: 128, fontSize: 26 })
  const note = textBlock('Verdict: glass looks cleanest, acrylic is the budget DIY route, and a magnetic mesh lid is the only one that keeps jumpers in without trapping heat or blocking your filter pipes.',
    M, head.y + 16 + t.height + 64, { size: 30, fill: MUTED, lh: 1.45 })
  return page(head.svg + t.svg + note.svg)
}

function pinComparisonVerdict() {
  const head = header('Lid comparison', 'Which Aquarium Lid Should You Actually Buy?',
    'The honest scorecard for rimless tanks — no winner-takes-all, just the right lid for your setup.')
  const cols = [
    { title: '', width: 252 },
    { title: 'Glass', width: 190, align: 'center' },
    { title: 'Acrylic', width: 190, align: 'center' },
    { title: 'Magnetic Mesh', width: 240, align: 'center', accent: true },
  ]
  const rows = [
    ['Evaporation', 'Lowest', 'Low', 'Higher — top up weekly'],
    ['Feeding access', 'Lift the whole lid', 'Lift or slide', 'Flip feeding window'],
    ['Maintenance', 'Scrape algae film', 'Scratches easily', 'Rinse the mesh'],
    ['Best for', 'Low-tech, no jumpers', 'Budget custom shapes', 'Jumpers + planted tanks'],
  ]
  const t = table(M, head.y + 16, cols, rows, { rowH: 112, fontSize: 26 })
  const y = head.y + 16 + t.height + 52
  const b = bulletList([
    ['Keeping bettas, killifish or wrasses?', 'Jump safety beats evaporation — go mesh.'],
    ['Running CO2 and strong lights?', 'Mesh keeps gas exchange and cooling working.'],
    ['Hate topping up water?', 'Glass wins — if nothing in the tank jumps.'],
  ], M, y + 30, W - 2 * M, { size: 29, gap: 22 })
  return page(head.svg + t.svg + b.svg)
}

function sizeCard({ kicker, title, subtitle, rows, note }) {
  const head = header(kicker, title, subtitle)
  const cols = [
    { title: 'Model', width: 280 },
    { title: 'Footprint', width: 280, align: 'center' },
    { title: 'Volume', width: 312, align: 'center', accent: true },
  ]
  const t = table(M, head.y + 16, cols, rows, { rowH: rows.length > 6 ? 80 : 96, fontSize: 28 })
  const n = textBlock(note, M, head.y + 16 + t.height + 62, { size: 29, fill: MUTED, lh: 1.45 })
  return page(head.svg + t.svg + n.svg)
}

const cm = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1))
const footprint = (m) => `${cm(m.lengthCm)} × ${cm(m.widthCm)} cm`
const volume = (m) => `${m.litres} L · ${m.gallons} gal`

function pinAda({ brands }) {
  return sizeCard({
    kicker: 'Size guide · ADA',
    title: 'ADA Cube Garden Lid Size Chart',
    subtitle: 'Every Cube Garden footprint, matched to a cut-to-fit magnetic mesh lid.',
    rows: brands.ada.models.map((m) => [m.model.replace('Cube Garden ', ''), footprint(m), volume(m)]),
    note: 'Measure the outer glass, not the waterline. Leave a small notch where lily pipes cross the rim — the mesh trims with scissors, no glazier needed.',
  })
}

function pinUns({ brands }) {
  return sizeCard({
    kicker: 'Size guide · UNS',
    title: 'Ultum Nature Systems Lid Size Chart',
    subtitle: 'UNS rimless footprints at a glance — find your tank, order the exact fit.',
    rows: brands.uns.models.map((m) => [`UNS ${m.model}`, footprint(m), volume(m)]),
    note: 'UNS glass is thick and clean-edged: mount the magnetic frame on the outer edge so the silicone lines stay visible and the seal stays jump-proof.',
  })
}

function pinWaterboxGallon({ brands, sizes }) {
  const gallon = sizes.filter((s) => s.slug.includes('gallon')).slice(0, 5)
  const rows = [
    ...brands.waterbox.models.map((m) => [`Waterbox ${m.model}`, footprint(m), volume(m)]),
    ...gallon.map((s) => [s.title.replace(' Tank Lid', ''), `${cm(s.lengthCm)} × ${cm(s.widthCm)} cm`, 'standard rimless']),
  ]
  return sizeCard({
    kicker: 'Size guide · Waterbox & Gallon',
    title: 'Waterbox & Standard Gallon Lid Sizes',
    subtitle: 'Cube and Marine X footprints, plus the classic gallon tanks everyone asks about.',
    rows,
    note: 'Gallon labels lie — the same “20 gallon” comes in high and long. Always order by outer dimensions in centimetres, never by the gallon name alone.',
  })
}

function pinAnatomy() {
  const head = header('Product anatomy', 'Anatomy of a Magnetic Mesh Lid',
    'Four parts working together to keep fish in and light, air and food flowing.')
  const diagramY = head.y + 262
  const labels = [
    ['Magnetic frame', 'Snaps to the rim, seals every edge', M, diagramY - 238, 300],
    ['Feeding window', 'Flip it open, drop food in', W - M - 300, diagramY - 238, 300],
    ['Fine honeycomb mesh', 'Light and air pass, fish do not', M, diagramY + 292, 340],
    ['Corner clips', 'Hold the lid flush, no gaps', W - M - 300, diagramY + 292, 300],
  ]
  let svg = head.svg + tankDiagram(W / 2, diagramY, 680, 60, 30, 'anatomy')
  for (const [title, body, x, y, w] of labels) {
    const t = textBlock(title, x, y, { size: 29, weight: 700, width: w, lh: 1.25 })
    const b = textBlock(body, x, y + t.height + 2, { size: 25, fill: MUTED, width: w, lh: 1.35 })
    svg += `<rect x="${x}" y="${y - 34}" width="44" height="6" rx="3" fill="${ORANGE}"/>` + t.svg + b.svg
  }
  const b = bulletList([
    ['Does not shade your plants', 'The fine mesh lets your light reach the carpet.'],
    ['Cut to your exact footprint', 'Custom sizes up to 200 × 60 cm, free worldwide shipping.'],
  ], M, diagramY + 468, W - 2 * M, { size: 29, gap: 14 })
  return page(svg + b.svg)
}

function pinDiy() {
  const head = header('DIY fit', 'Trim It Around Your Filter Pipes',
    'A mesh lid you cut yourself beats a glass lid you cannot modify. Three steps, five minutes.')
  let svg = head.svg + tankDiagram(W / 2, head.y + 222, 660, 60, 30, 'diy')
  const steps = [
    ['1 · Measure the outer glass', 'Length × width in centimetres — that is your lid size.'],
    ['2 · Mark pipe and cable spots', 'Lily pipes, CO2 tubing, heater cables: mark where they cross the rim.'],
    ['3 · Snip small notches', 'Scissors through mesh and frame. The magnetic edge still seals the rest.'],
  ]
  const b = bulletList(steps, M, head.y + 492, W - 2 * M, { size: 30, gap: 24 })
  svg += b.svg
  const note = textBlock('Feeding window included — no lifting the whole lid.',
    M, head.y + 492 + b.height + 28, { size: 29, fill: MUTED, lh: 1.45 })
  return page(svg + note.svg)
}

function pinJumpers() {
  const head = header('Jump-proof guide', '7 Aquarium Fish Most Likely to Jump',
    'Rimless tanks look stunning — until a favourite fish lands on the floor. Watch these seven.')
  const fish = [
    ['Betta', 'Explores the surface, jumps at food and rivals.'],
    ['Guppy & Endler', 'Small, fast, and startled by shadows overhead.'],
    ['Killifish', 'Built to leap between pools in the wild.'],
    ['Hatchetfish', 'Surface dwellers with a genuine flight reflex.'],
    ['Pencilfish', 'Nervous schoolers that bolt upward when spooked.'],
    ['Wrasse', 'Powerful jumpers — the classic carpet-surfing loss.'],
    ['Danio & Rainbowfish', 'Active top-water swimmers, gone in a blink.'],
  ]
  let svg = head.svg
  let y = head.y + 26
  fish.forEach(([name, body], i) => {
    const h = 104
    svg += card(M, y, W - 2 * M, h)
    svg += `<circle cx="${M + 58}" cy="${y + h / 2}" r="34" fill="${ORANGE}"/>`
    svg += `<text x="${M + 58}" y="${y + h / 2 + 13}" font-family="${FONT}" font-size="36" font-weight="800" fill="#17181D" text-anchor="middle">${i + 1}</text>`
    const t = textBlock(name, M + 124, y + 46, { size: 32, weight: 700, width: W - 2 * M - 150 })
    const b = textBlock(body, M + 124, y + 84, { size: 26, fill: MUTED, width: W - 2 * M - 150 })
    svg += t.svg + b.svg
    y += h + 14
  })
  const note = textBlock('A flush magnetic mesh lid stops all seven.',
    M, y + 24, { size: 29, fill: MUTED, lh: 1.45 })
  return page(svg + note.svg)
}

// ---------------------------------------------------------------- main

const PINS = [
  {
    file: '01-glass-vs-acrylic-vs-magnetic-mesh-lid.png',
    make: pinComparisonTable,
    board: 'Aquarium Lid Comparisons',
    title: 'Glass vs Acrylic vs Magnetic Mesh Aquarium Lid: Honest Comparison',
    description: 'Comparing glass, acrylic and magnetic mesh aquarium lids on light, airflow, pipe cutouts and jump safety for rimless tanks. See which lid keeps fish in without trapping heat.',
    url: 'https://besegem.com/blog/mesh-vs-glass-aquarium-lid',
  },
  {
    file: '02-which-aquarium-lid-should-you-buy.png',
    make: pinComparisonVerdict,
    board: 'Aquarium Lid Comparisons',
    title: 'Which Aquarium Lid Should You Buy? Glass, Acrylic or Mesh',
    description: 'Evaporation, feeding access and maintenance compared across glass, acrylic and magnetic mesh lids — plus which lid suits bettas, planted tanks and CO2 setups best.',
    url: 'https://besegem.com/products/magnetic-aquarium-mesh-lid',
  },
  {
    file: '03-ada-cube-garden-lid-size-chart.png',
    make: pinAda,
    board: 'Rimless Tank Size Guides',
    title: 'ADA Cube Garden Lid Size Chart: 30C to 120-P Footprints',
    description: 'ADA Cube Garden 30C, 45-P, 60-P, 60-F, 90-P and 120-P dimensions in centimetres with matching magnetic mesh lid sizes. Measure outer glass for a flush, jump-proof fit.',
    url: 'https://besegem.com/brands/ada',
  },
  {
    file: '04-uns-rimless-lid-size-chart.png',
    make: pinUns,
    board: 'Rimless Tank Size Guides',
    title: 'UNS Rimless Tank Lid Size Chart: 30C, 45U, 60U, 60F, 90U',
    description: 'Ultum Nature Systems rimless tank footprints and volumes with cut-to-fit magnetic mesh lid sizing. Keep UNS aquascapes open-top and jump-proof at the same time.',
    url: 'https://besegem.com/brands/uns',
  },
  {
    file: '05-waterbox-and-gallon-lid-sizes.png',
    make: pinWaterboxGallon,
    board: 'Rimless Tank Size Guides',
    title: 'Waterbox Cube & Standard Gallon Tank Lid Sizes in cm',
    description: 'Waterbox Cube 10, Cube 20 and Marine X footprints plus standard 5 to 20 gallon rimless dimensions — order your magnetic mesh lid by centimetres, not gallon labels.',
    url: 'https://besegem.com/brands/waterbox',
  },
  {
    file: '06-anatomy-of-a-magnetic-mesh-lid.png',
    make: pinAnatomy,
    board: 'Magnetic Mesh Lid Ideas',
    title: 'Anatomy of a Magnetic Mesh Aquarium Lid, Explained',
    description: 'Magnetic frame, feeding window, fine honeycomb mesh and corner clips: how a cut-to-fit mesh lid keeps fish in while light, air and food still flow through.',
    url: 'https://besegem.com/products/magnetic-aquarium-mesh-lid',
  },
  {
    file: '07-trim-mesh-lid-around-filter-pipes.png',
    make: pinDiy,
    board: 'Magnetic Mesh Lid Ideas',
    title: 'How to Trim a Mesh Lid Around Lily Pipes in 3 Steps',
    description: 'Measure outer glass, mark pipe and cable spots, snip small notches with scissors. A DIY magnetic mesh lid fits filters and CO2 tubing glass lids cannot.',
    url: 'https://besegem.com/blog/how-to-measure-an-aquarium-for-a-mesh-lid',
  },
  {
    file: '08-7-fish-most-likely-to-jump.png',
    make: pinJumpers,
    board: 'Jump-Proof Rimless Tanks',
    title: '7 Aquarium Fish Most Likely to Jump Out of a Rimless Tank',
    description: 'Bettas, guppies, killifish, hatchetfish, pencilfish, wrasse and danios are famous jumpers. A flush magnetic mesh lid stops all seven without shading plants.',
    url: 'https://besegem.com/blog/why-do-fish-jump-out-of-aquariums',
  },
]

async function main() {
  const sharp = await loadSharp()
  const data = await loadData()
  await mkdir(outDir, { recursive: true })

  for (const pin of PINS) {
    if (pin.title.length > 100) throw new Error(`Pin title over 100 chars: ${pin.file}`)
    if (pin.description.length > 250) throw new Error(`Pin description over 250 chars: ${pin.file}`)
    const svg = pin.make(data)
    const out = path.join(outDir, pin.file)
    await sharp(Buffer.from(svg)).png().toFile(out)
    const meta = await sharp(out).metadata()
    if (meta.width !== W || meta.height !== H) {
      throw new Error(`${pin.file} is ${meta.width}x${meta.height}, expected ${W}x${H}`)
    }
    console.log(`${pin.file}  ${meta.width}x${meta.height}`)
  }

  const manifest = [
    '# BESEGEM Pinterest Pins',
    '',
    'Generated by `scripts/generate-pinterest-pins.mjs` — 1000 × 1500 px PNG (2:3).',
    '',
    '| File | Pinterest board | Pin title | SEO description | Landing page |',
    '| --- | --- | --- | --- | --- |',
    ...PINS.map((p) => `| ${p.file} | ${p.board} | ${p.title} | ${p.description} | ${p.url} |`),
    '',
  ].join('\n')
  await writeFile(path.join(outDir, 'manifest.md'), manifest)
  console.log(`manifest.md  ${PINS.length} pins`)
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
