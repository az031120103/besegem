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
//
// The lid redrawn to match the real BESEGEM black magnetic mesh lid:
// - FLUSH: the lid footprint is exactly the tank top footprint — zero
//   overhang. (An earlier version drew the lid 1.5 cm larger per side;
//   that brim is gone. The site's "lids are made slightly larger" rule
//   still applies to the product, not to this diagram's outline.)
// - The lid is a thin dark frame band (#18181b) hugging the rim, with
//   small right-angle corner clips; there is no thick slab side.
// - The mesh area is transparent so the water surface below shows
//   through it; the water plane sits 2 cm below the rim.
// - A rectangular feeding window sits at the centre of the mesh, sized
//   from the tank's short side (see the WINDOW_* rules below) and
//   clamped so it always stays inside the mesh area.

const COS30 = 0.8660254037844386
const SIN30 = 0.5

const VIEW_WIDTH = 240
const VIEW_HEIGHT = 160
const PADDING = 10
const WALL_HEIGHT_FACTOR = 0.6
const SHADOW_RESERVE = 10
const WATER_DROP_CM = 2

// Thin magnetic frame band around the mesh, as a fraction of the tank's
// short side so it reads equally thin on every size.
const FRAME_WIDTH_FRACTION = 0.05
const FRAME_WIDTH_MIN_CM = 1.2
const FRAME_WIDTH_MAX_CM = 3

// Corner clips: right-angle brackets hugging each top corner. Arm length
// scales with the short side; arm width is fixed.
const CLIP_ARM_FRACTION = 0.12
const CLIP_ARM_MIN_CM = 3
const CLIP_ARM_MAX_CM = 6
const CLIP_WIDTH_CM = 1.5

// Central feeding window, centred on the mesh. Long side runs along the
// tank length. Both dimensions scale with the short side and are capped
// so the window never crowds the frame, even on the smallest tanks
// (40.6 × 20.3 and 30 × 30). The defensive 0.6 × inner-mesh clamp below
// guarantees the window stays inside the mesh for any input.
const WINDOW_LENGTH_FRACTION = 0.5
const WINDOW_LENGTH_MIN_CM = 8
const WINDOW_LENGTH_MAX_CM = 20
const WINDOW_WIDTH_FRACTION = 0.3
const WINDOW_WIDTH_MIN_CM = 5
const WINDOW_WIDTH_MAX_CM = 12
const WINDOW_INNER_INSET_CM = 1
const WINDOW_TAB_HALF_WIDTH_CM = 1
const WINDOW_TAB_OUT_CM = 1.2

export interface TankDiagramGeometry {
  viewBox: string
  shadow: { cx: number; cy: number; rx: number; ry: number }
  tankLeftFace: string
  tankRightFace: string
  /** Water plane, 2 cm below the rim; shows through the transparent mesh. */
  waterSurface: string
  /** Outer rim of the lid = tank top footprint exactly (flush, 0 overhang). */
  lidOuter: string
  /** Inner edge of the frame band; the mesh area inside it. */
  lidInner: string
  /** Four right-angle corner clips, one per top corner. */
  cornerClips: string[]
  /** Feeding window: outer frame, double-line inner frame, flip-lid tab. */
  feedingWindowOuter: string
  feedingWindowInner: string
  feedingWindowTab: string
  /** Frame band width in cm, for tests. */
  frameWidthCm: number
  /** Feeding window size in cm, for tests. */
  feedingWindowSize: { lengthCm: number; widthCm: number }
}

type Pt = readonly [number, number]

function clamp(n: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, n))
}

function project(x: number, y: number, z: number): Pt {
  return [(x - y) * COS30, (x + y) * SIN30 - z]
}

function pointsToString(points: readonly Pt[]): string {
  return points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')
}

function round1(n: number): number {
  return Math.round(n * 10) / 10
}

/** Four corners of a rectangle centred at (cx, cy) in tank coords, at height z. */
function centredRect(cx: number, cy: number, len: number, wid: number, z: number): readonly Pt[] {
  return [
    project(cx - len / 2, cy - wid / 2, z),
    project(cx + len / 2, cy - wid / 2, z),
    project(cx + len / 2, cy + wid / 2, z),
    project(cx - len / 2, cy + wid / 2, z),
  ]
}

/**
 * Right-angle bracket hugging the top corner (cx, cy). d1/d2 are the unit
 * directions along the two tank edges leaving that corner; the bracket
 * arms run `arm` cm along each edge and are `w` cm wide. Returns the
 * 6-point L outline, projected at height z.
 */
function cornerClip(
  cx: number,
  cy: number,
  d1: Pt,
  d2: Pt,
  arm: number,
  w: number,
  z: number,
): readonly Pt[] {
  const at = (a: number, b: number): Pt => project(cx + a * d1[0] + b * d2[0], cy + a * d1[1] + b * d2[1], z)
  return [at(0, 0), at(arm, 0), at(arm, w), at(w, w), at(w, arm), at(0, arm)]
}

export function projectTankDiagram(lengthCm: number, widthCm: number): TankDiagramGeometry {
  if (!Number.isFinite(lengthCm) || !Number.isFinite(widthCm) || lengthCm <= 0 || widthCm <= 0) {
    throw new RangeError(`projectTankDiagram needs positive finite dimensions, got ${lengthCm} x ${widthCm}`)
  }

  const wallH = WALL_HEIGHT_FACTOR * widthCm
  const L = lengthCm
  const W = widthCm
  const S = Math.min(L, W)
  const frameW = clamp(FRAME_WIDTH_FRACTION * S, FRAME_WIDTH_MIN_CM, FRAME_WIDTH_MAX_CM)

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

  // Water surface: full footprint, 2 cm below the rim.
  const waterSurface = centredRect(L / 2, W / 2, L, W, wallH - WATER_DROP_CM)

  // Lid, flush with the rim: outer edge is the tank top footprint itself.
  const lidOuter = tankTop
  const lidInner = centredRect(L / 2, W / 2, L - 2 * frameW, W - 2 * frameW, wallH)

  // Corner clips, one per top corner.
  const clipArm = clamp(CLIP_ARM_FRACTION * S, CLIP_ARM_MIN_CM, CLIP_ARM_MAX_CM)
  const cornerClips = [
    cornerClip(0, 0, [1, 0], [0, 1], clipArm, CLIP_WIDTH_CM, wallH),
    cornerClip(L, 0, [-1, 0], [0, 1], clipArm, CLIP_WIDTH_CM, wallH),
    cornerClip(L, W, [-1, 0], [0, -1], clipArm, CLIP_WIDTH_CM, wallH),
    cornerClip(0, W, [1, 0], [0, -1], clipArm, CLIP_WIDTH_CM, wallH),
  ]

  // Central feeding window, sized from the short side and clamped to
  // stay inside the mesh area with room to spare.
  const innerL = L - 2 * frameW
  const innerW = W - 2 * frameW
  const winL = Math.min(clamp(WINDOW_LENGTH_FRACTION * S, WINDOW_LENGTH_MIN_CM, WINDOW_LENGTH_MAX_CM), 0.6 * innerL)
  const winW = Math.min(clamp(WINDOW_WIDTH_FRACTION * S, WINDOW_WIDTH_MIN_CM, WINDOW_WIDTH_MAX_CM), 0.6 * innerW)
  const feedingWindowOuter = centredRect(L / 2, W / 2, winL, winW, wallH)
  const feedingWindowInner = centredRect(L / 2, W / 2, winL - 2 * WINDOW_INNER_INSET_CM, winW - 2 * WINDOW_INNER_INSET_CM, wallH)
  // Flip-lid clasp: a small tab on the middle of the window's front-long
  // edge, sticking out toward the frame (stays well inside the mesh).
  const tabY0 = W / 2 + winW / 2
  const feedingWindowTab: readonly Pt[] = [
    project(L / 2 - WINDOW_TAB_HALF_WIDTH_CM, tabY0, wallH),
    project(L / 2 + WINDOW_TAB_HALF_WIDTH_CM, tabY0, wallH),
    project(L / 2 + WINDOW_TAB_HALF_WIDTH_CM, tabY0 + WINDOW_TAB_OUT_CM, wallH),
    project(L / 2 - WINDOW_TAB_HALF_WIDTH_CM, tabY0 + WINDOW_TAB_OUT_CM, wallH),
  ]

  // Fit everything into the viewBox. The water, clips and window all sit
  // inside the tank footprint, so the tank corners alone bound the scene
  // (plus room for the ground shadow).
  const all = [...tankBottom, ...tankTop]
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
    waterSurface: pointsToString(waterSurface.map(map)),
    lidOuter: pointsToString(lidOuter.map(map)),
    lidInner: pointsToString(lidInner.map(map)),
    cornerClips: cornerClips.map((clip) => pointsToString(clip.map(map))),
    feedingWindowOuter: pointsToString(feedingWindowOuter.map(map)),
    feedingWindowInner: pointsToString(feedingWindowInner.map(map)),
    feedingWindowTab: pointsToString(feedingWindowTab.map(map)),
    frameWidthCm: round1(frameW),
    feedingWindowSize: { lengthCm: round1(winL), widthCm: round1(winW) },
  }
}
