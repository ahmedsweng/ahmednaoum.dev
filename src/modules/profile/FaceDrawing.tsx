import { useId } from 'react'
import { portraitSize } from './portrait'

/** The finished portrait artwork, inked in the current text colour. */
export function FaceDrawing() {
  const id = useId()
  const { width, height } = portraitSize
  const area = { x: 0, y: 0, width, height }

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label="Line drawing of Ahmed Naoum"
      className="h-auto w-full text-ink"
    >
      <mask id={id} maskUnits="userSpaceOnUse" {...area}>
        <image href="/portrait-lines.png" {...area} />
      </mask>
      <rect {...area} fill="currentColor" mask={`url(#${id})`} />
    </svg>
  )
}
