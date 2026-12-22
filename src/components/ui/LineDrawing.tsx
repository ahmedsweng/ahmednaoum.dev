import type { CSSProperties } from 'react'

export type Stroke = { d: string; weight: number }

/** Rough pen travel: the distance through a path's points. Good enough to pace the strokes. */
function strokeLength(d: string): number {
  const numbers = d.match(/-?\d+(\.\d+)?/g)?.map(Number) ?? []
  let length = 0
  for (let i = 2; i + 1 < numbers.length; i += 2) {
    length += Math.hypot(
      (numbers[i] ?? 0) - (numbers[i - 2] ?? 0),
      (numbers[i + 1] ?? 0) - (numbers[i - 1] ?? 0),
    )
  }
  return length
}

/** Gives each stroke a slice of the total time, one after another. Short marks keep a minimum. */
export function timeStrokes(strokes: Stroke[], seconds: number) {
  const weights = strokes.map((stroke) => Math.max(strokeLength(stroke.d), 60) ** 0.7)
  const total = weights.reduce((sum, weight) => sum + weight, 0)
  let elapsed = 0
  return strokes.map((stroke, index) => {
    const duration = ((weights[index] ?? 0) / total) * seconds
    const timed = { ...stroke, delay: elapsed, duration }
    elapsed += duration
    return timed
  })
}

type LineDrawingProps = {
  strokes: Stroke[]
  viewBox: string
  seconds: number
  /** Accessible name. Leave out for decoration. */
  label?: string
  /** `static` shows the finished drawing, `wait` holds it blank, `play` draws it. */
  state?: 'static' | 'wait' | 'play'
  className?: string
}

export function LineDrawing({
  strokes,
  viewBox,
  seconds,
  label,
  state = 'static',
  className,
}: LineDrawingProps) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-draw={state}
      className={className}
    >
      {timeStrokes(strokes, seconds).map(({ d, weight, delay, duration }) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          strokeWidth={weight}
          style={
            {
              '--delay': `${delay.toFixed(3)}s`,
              '--duration': `${duration.toFixed(3)}s`,
            } as CSSProperties
          }
        />
      ))}
    </svg>
  )
}
