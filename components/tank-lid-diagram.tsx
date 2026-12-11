// Isometric 3D side/top view of a rimless tank with a mesh lid.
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
  const geo = projectTankDiagram(lengthCm, widthCm)
  const ariaLabel =
    label ?? `Isometric diagram of a ${lengthCm} by ${widthCm} centimetre tank with a mesh lid`
  return (
    <svg viewBox={geo.viewBox} className={className} role="img" aria-label={ariaLabel}>
      <title>{ariaLabel}</title>
      <defs>
        <pattern id={patternId} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#f8fafc" />
          <path d="M6 0H0V6" fill="none" stroke="#94a3b8" strokeWidth="0.7" />
        </pattern>
      </defs>
      <ellipse cx={geo.shadow.cx} cy={geo.shadow.cy} rx={geo.shadow.rx} ry={geo.shadow.ry} fill="#0f172a" opacity="0.06" />
      <polygon
        points={geo.tankLeftFace}
        fill="#e0f2fe"
        fillOpacity="0.55"
        stroke="#94a3b8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.tankRightFace}
        fill="#bae6fd"
        fillOpacity="0.6"
        stroke="#94a3b8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.lidLeftFace}
        fill="#cbd5e1"
        stroke="#94a3b8"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.lidRightFace}
        fill="#94a3b8"
        stroke="#64748b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <polygon
        points={geo.lidTopFace}
        fill={`url(#${patternId})`}
        stroke="#64748b"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  )
}
