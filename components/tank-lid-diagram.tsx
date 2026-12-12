// Isometric 3D side/top view of a rimless tank with a black magnetic
// mesh lid, redrawn to match the real BESEGEM lid: flush rim, thin dark
// frame, corner clips, transparent charcoal mesh over clear water, and a
// central feeding window.
//
// Pure inline SVG, fully deterministic: no Math.random, no Date, no
// window. The mesh pattern id comes from React useId(), so many instances
// on one page never share a <defs> id. Geometry comes from
// lib/tank-diagram.ts (real length/width from the size data, drawn to
// scale; wall height is schematic — see that file).

import { useId } from 'react'
import { projectTankDiagram } from '@/lib/tank-diagram'

interface TankLidDiagramProps {
  lengthCm: number
  widthCm: number
  className?: string
  label?: string
}

export function TankLidDiagram({ lengthCm, widthCm, className, label }: TankLidDiagramProps) {
  const patternId = useId()
  const frameId = useId()
  const geo = projectTankDiagram(lengthCm, widthCm)
  const ariaLabel =
    label ?? `Isometric diagram of a ${lengthCm} by ${widthCm} centimetre tank with a mesh lid`
  return (
    <svg viewBox={geo.viewBox} className={className} role="img" aria-label={ariaLabel}>
      <title>{ariaLabel}</title>
      <defs>
        {/* Fine black nylon hex mesh on a transparent tile. The small,
            lightly stroked hexagons leave the water and glass fully visible
            through the open holes, even in the size-card thumbnail. */}
        <pattern id={patternId} width="8.66" height="7.5" patternUnits="userSpaceOnUse">
          <path
            d="M0-2.5L2.165-1.25V1.25L0 2.5L-2.165 1.25V-1.25ZM4.33-2.5L6.495-1.25V1.25L4.33 2.5L2.165 1.25V-1.25ZM2.165 1.25L4.33 2.5V5L2.165 6.25L0 5V2.5ZM6.495 1.25L8.66 2.5V5L6.495 6.25L4.33 5V2.5Z"
            fill="none"
            stroke="#18181b"
            strokeWidth="0.72"
            strokeLinejoin="round"
          />
        </pattern>
        {/* Hollow magnetic frame: outer rim rectangle minus the inner
            mesh rectangle (evenodd), so the interior is never filled. */}
        <mask id={frameId}>
          <polygon points={geo.lidOuter} fill="#fff" />
          <polygon points={geo.lidInner} fill="#000" />
        </mask>
      </defs>
      <ellipse cx={geo.shadow.cx} cy={geo.shadow.cy} rx={geo.shadow.rx} ry={geo.shadow.ry} fill="#0f172a" opacity="0.06" />
      {/* Water surface, 2 cm below the rim — drawn first so the glass
          faces tint over it and the mesh pattern sits on top of it. */}
      <polygon
        points={geo.waterSurface}
        fill="#5eead4"
        fillOpacity="0.18"
        stroke="#14b8a6"
        strokeOpacity="0.45"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      {/* Rimless glass walls: pale and translucent, soft light outline. */}
      <polygon
        points={geo.tankLeftFace}
        fill="#e0f2fe"
        fillOpacity="0.5"
        stroke="#cbd5e1"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.tankRightFace}
        fill="#bae6fd"
        fillOpacity="0.55"
        stroke="#cbd5e1"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      {/* Hollow magnetic frame band, flush with the glass rim: only the
          band between the outer and inner lid rectangles is painted. */}
      <polygon
        points={geo.lidOuter}
        fill="#18181b"
        stroke="#18181b"
        strokeWidth="1.5"
        strokeLinejoin="round"
        mask={`url(#${frameId})`}
      />
      {/* Transparent black nylon mesh inside the frame; water shows
          through the open weave. */}
      <polygon
        points={geo.lidInner}
        fill={`url(#${patternId})`}
        stroke="#18181b"
        strokeWidth="0.75"
        strokeLinejoin="round"
      />
      {/* Small right-angle corner clips holding the lid on the rim. */}
      {geo.cornerClips.map((points, index) => (
        <polygon
          key={index}
          points={points}
          fill="#3f3f46"
          stroke="#71717a"
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
      ))}
      {/* Central feeding window: same transparent nylon mesh inside it,
          double-line frame, and a small flip-lid tab on the front-long
          edge. No opaque fill — the mesh pattern shows through. */}
      <polygon
        points={geo.feedingWindowOuter}
        fill={`url(#${patternId})`}
        stroke="#18181b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.feedingWindowInner}
        fill="none"
        stroke="#18181b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon points={geo.feedingWindowTab} fill="#18181b" strokeLinejoin="round" />
    </svg>
  )
}
