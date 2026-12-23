'use client'

import { useRef } from 'react'
import { useSeen } from '@/lib/useSeen'
import { LineDrawing, type Stroke } from './LineDrawing'

type DrawOnViewProps = {
  strokes: Stroke[]
  viewBox: string
  seconds: number
  label?: string
  className?: string
}

/** Draws once, when the drawing first scrolls into view. */
export function DrawOnView({ className, ...drawing }: DrawOnViewProps) {
  const ref = useRef<HTMLSpanElement>(null)
  const seen = useSeen(ref)

  return (
    <span ref={ref} className={`block ${className ?? ''}`}>
      <LineDrawing {...drawing} state={seen ? 'play' : 'wait'} className="size-full" />
    </span>
  )
}
