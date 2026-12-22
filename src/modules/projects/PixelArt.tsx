import type { CSSProperties } from 'react'
import type { Pixel } from './pixels'

export function PixelArt({
  pixels,
  viewBox = '0 0 1000 1000',
  className = '',
}: {
  pixels: Pixel[]
  viewBox?: string
  className?: string
}) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" className={className}>
      {pixels.map((pixel, index) => (
        <rect
          key={`${pixel.x}-${pixel.y}`}
          className="pixel"
          style={{ '--i': index, color: pixel.fill } as CSSProperties}
          x={pixel.x}
          y={pixel.y}
          width={pixel.size}
          height={pixel.size}
          rx={16}
          fill={pixel.fill}
        />
      ))}
    </svg>
  )
}
