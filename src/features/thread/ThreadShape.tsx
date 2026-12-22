import type { Fit } from './path'

export type Drawing = { d: string; view: [width: number, height: number] }

/** Reserves room for something the thread draws as it passes. */
export function ThreadShape({
  drawing,
  fit = 'contain',
  direct = false,
  color,
  className = '',
}: {
  drawing: Drawing
  fit?: Fit
  /** Join straight to the previous drawing, without the narrow-screen detour. */
  direct?: boolean
  /** Ink for this drawing alone; the line around it keeps its own. */
  color?: string
  className?: string
}) {
  return (
    <div
      aria-hidden="true"
      data-thread="shape"
      data-d={drawing.d}
      data-view={drawing.view.join(' ')}
      data-fit={fit}
      data-direct={direct || undefined}
      data-color={color}
      className={className}
    />
  )
}

/** Steers the thread down one margin so it does not cross the text. */
export function ThreadVia({ side }: { side: 'left' | 'right' }) {
  return <i aria-hidden="true" data-thread="via" data-side={side} className="block h-0" />
}
