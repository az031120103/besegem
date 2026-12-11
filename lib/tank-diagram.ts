// Isometric projection geometry for the tank + mesh-lid diagram
// (components/tank-lid-diagram.tsx). Pure math, no React — testable in Node.
//
// Projection: standard 30° isometric. Screen x = (x − y) · cos30,
// screen y = (x + y) · sin30 − z, where x runs along the tank length,
// y along the width, z straight up. Both ground axes use the same scale,
// so the projected top-face edge ratio is exactly the real length:width
// ratio of the tank.
//
// What is real and what is schematic:
// - Length and width come from the real SizeGuide data
//   (typicalLengthCm / typicalWidthCm) and are drawn to scale.
// - Tank wall height is schematic (0.6 × width) because the size data has
//   no height field. It is NOT presented as a real dimension.
// - The lid is drawn 1.5 cm larger than the tank on every side, matching
//   the site's rule that custom lids are made slightly larger than the
//   measured tank to ensure full coverage.

const COS30 = 0.8660254037844386
const SIN30 = 0.5

const VIEW_WIDTH = 240
const VIEW_HEIGHT = 160
const PADDING = 10
const LID_OVERHANG_CM = 1.5
const LID_THICKNESS_CM = 2
const WALL_HEIGHT_FACTOR = 0.6
const SHADOW_RESERVE = 10

export const TANK_DIAGRAM_LID_OVERHANG_CM = LID_OVERHANG_CM

export interface TankDiagramGeometry {
  viewBox: string
  shadow: { cx: number; cy: number; rx: number; ry: number }
  tankLeftFace: string
  tankRightFace: string
  lidTopFace: string
  lidLeftFace: string
  lidRightFace: string
}

type Pt = readonly [number, number]

function project(x: number, y: number, z: number): Pt {
  return [(x - y) * COS30, (x + y) * SIN30 - z]
}

function pointsToString(points: readonly Pt[]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

export function projectTankDiagram(lengthCm: number, widthCm: number): TankDiagramGeometry {
  if (!Number.isFinite(lengthCm) || !Number.isFinite(widthCm) || lengthCm <= 0 || widthCm <= 0) {
    throw new RangeError(`projectTankDiagram needs positive finite dimensions, got ${lengthCm} x ${widthCm}`)
  }

  const wallH = WALL_HEIGHT_FACTOR * widthCm
  const L = lengthCm
  const W = widthCm
  const o = LID_OVERHANG_CM
  const t = LID_THICKNESS_CM

  // Tank corners: top (z = wallH) and bottom (z = 0), in
  // [origin, +length, +length+width, +width] order.
  const tankTop: readonly Pt[] = [
    project(0, 0, wallH),
    project(L, 0, wallH),
    project(L, W, wallH),
    project(0, W, wallH),
  ]
  const tankBottom: readonly Pt[] = [
    project(0, 0, 0),
    project(L, 0, 0),
    project(L, W, 0),
    project(0, W, 0),
  ]
  // Visible side faces: y = W (front-left) and x = L (front-right).
  const tankLeftFace: readonly Pt[] = [tankBottom[3], tankBottom[2], tankTop[2], tankTop[3]]
  const tankRightFace: readonly Pt[] = [tankBottom[1], tankBottom[2], tankTop[2], tankTop[1]]

  // Lid slab: footprint expanded by the overhang on every side, from
  // z = wallH up to z = wallH + thickness.
  const lidBottom: readonly Pt[] = [
    project(-o, -o, wallH),
    project(L + o, -o, wallH),
    project(L + o, W + o, wallH),
    project(-o, W + o, wallH),
  ]
  const lidTop: readonly Pt[] = [
    project(-o, -o, wallH + t),
    project(L + o, -o, wallH + t),
    project(L + o, W + o, wallH + t),
    project(-o, W + o, wallH + t),
  ]
  const lidLeftFace: readonly Pt[] = [lidBottom[3], lidBottom[2], lidTop[2], lidTop[3]]
  const lidRightFace: readonly Pt[] = [lidBottom[1], lidBottom[2], lidTop[2], lidTop[1]]

  // Fit everything (plus room for the ground shadow) into the viewBox.
  const all = [...tankBottom, ...tankTop, ...lidBottom, ...lidTop]
  const minX = Math.min(...all.map(([x]) => x))
  const maxX = Math.max(...all.map(([x]) => x))
  const minY = Math.min(...all.map(([, y]) => y))
  const maxY = Math.max(...all.map(([, y]) => y))
  const spanX = maxX - minX
  const spanY = maxY - minY + SHADOW_RESERVE
  const scale = Math.min((VIEW_WIDTH - PADDING * 2) / spanX, (VIEW_HEIGHT - PADDING * 2) / spanY)
  const offsetX = (VIEW_WIDTH - spanX * scale) / 2 - minX * scale
  const offsetY = (VIEW_HEIGHT - spanY * scale) / 2 - minY * scale
  const map = ([x, y]: Pt): Pt => [x * scale + offsetX, y * scale + offsetY]

  return {
    viewBox: `0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`,
    shadow: {
      cx: round1(((minX + maxX) / 2) * scale + offsetX),
      cy: round1(maxY * scale + offsetY + SHADOW_RESERVE / 2 + 2),
      rx: round1((spanX * scale) / 2),
      ry: 4,
    },
    tankLeftFace: pointsToString(tankLeftFace.map(map)),
    tankRightFace: pointsToString(tankRightFace.map(map)),
    lidTopFace: pointsToString(lidTop.map(map)),
    lidLeftFace: pointsToString(lidLeftFace.map(map)),
    lidRightFace: pointsToString(lidRightFace.map(map)),
  }
}
