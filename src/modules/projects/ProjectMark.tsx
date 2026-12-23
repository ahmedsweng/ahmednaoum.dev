import type { Drawing } from '@/features/thread'
import { PixelArt } from './PixelArt'
import { pen } from './pen'
import { cloudViewBox, type Pixel } from './pixels'

const blob = 'M20 45C15 20 45 8 65 14C90 8 96 35 90 52C98 78 70 94 50 88C25 96 6 70 20 45Z'

/** The drawing, small, stamped on the project's colour. */
export function ProjectMark({
  color,
  drawing,
  pixels,
}: {
  color?: string
  drawing: Drawing
  pixels?: Pixel[]
}) {
  if (pixels) {
    return <PixelArt pixels={pixels} viewBox={cloudViewBox} className="h-7 w-11 shrink-0" />
  }
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="size-10 shrink-0">
      <path d={blob} fill={pen(color)} transform="scale(0.4)" />
      <svg
        aria-hidden="true"
        x="7"
        y="7"
        width="26"
        height="26"
        viewBox={`0 0 ${drawing.view.join(' ')}`}
      >
        <path
          d={drawing.d}
          fill="none"
          stroke="var(--paper)"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </svg>
  )
}
