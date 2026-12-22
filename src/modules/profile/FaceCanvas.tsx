'use client'

import { useEffect, useRef } from 'react'
import { DRAWN_EVENT } from '@/features/intro'
import { slice, toStroke } from './pen'
import { penStrokes, portraitSize } from './portrait'

const DRAW_MS = 1800
const MAX_PIXELS_WIDE = 900

/** The artwork (white lines on black) recoloured, with everything else transparent. */
function ink(image: HTMLImageElement, width: number, height: number, color: string) {
  const sheet = document.createElement('canvas')
  sheet.width = width
  sheet.height = height
  const context = sheet.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  context.drawImage(image, 0, 0, width, height)
  const mask = context.getImageData(0, 0, width, height)
  context.fillStyle = color
  context.fillRect(0, 0, width, height)
  const tinted = context.getImageData(0, 0, width, height)
  for (let i = 0; i < mask.data.length; i += 4) tinted.data[i + 3] = mask.data[i] as number
  context.putImageData(tinted, 0, 0)
  return sheet
}

/**
 * The portrait drawing itself. Each frame paints only the newest bit of line, using the
 * artwork as the pen's ink, so the cost per frame stays small on slow phones.
 */
export function FaceCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    // With motion reduced the intro never shows, so there is nothing to fetch.
    if (!canvas || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const done = () => canvas.dispatchEvent(new CustomEvent(DRAWN_EVENT, { bubbles: true }))
    const image = new Image()
    let frame = 0

    image.onload = () => {
      const density = Math.min(window.devicePixelRatio || 1, 2)
      const width = Math.min(MAX_PIXELS_WIDE, Math.round(canvas.clientWidth * density))
      const scale = width / portraitSize.width
      const height = Math.round(portraitSize.height * scale)
      const context = canvas.getContext('2d')
      const artwork = width > 0 ? ink(image, width, height, getComputedStyle(canvas).color) : null
      const pattern = artwork && context?.createPattern(artwork, 'no-repeat')
      if (!context || !artwork || !pattern) return done()

      canvas.width = width
      canvas.height = height
      context.strokeStyle = pattern
      context.lineCap = 'round'
      context.lineJoin = 'round'

      const strokes = penStrokes.map(toStroke)
      let started: number | undefined
      let next = 0
      let drawnUntil = 0

      const tick = (now: number) => {
        started ??= now
        const time = Math.min(1, (now - started) / DRAW_MS)
        while (next < strokes.length) {
          const stroke = strokes[next]
          if (!stroke || stroke.start > time) break
          const end = stroke.start + stroke.share
          const part = slice(
            stroke.points,
            Math.max(0, (drawnUntil - stroke.start) / stroke.share),
            Math.min(1, (time - stroke.start) / stroke.share),
          )
          context.lineWidth = stroke.width * scale
          context.beginPath()
          for (const [x, y] of part) context.lineTo(x * scale, y * scale)
          context.stroke()
          if (end > time) break
          next++
        }
        drawnUntil = time
        if (time < 1) {
          frame = requestAnimationFrame(tick)
          return
        }
        // Finish on the untouched artwork, so the result is exactly the drawing.
        context.clearRect(0, 0, width, height)
        context.drawImage(artwork, 0, 0)
        done()
      }
      frame = requestAnimationFrame(tick)
    }
    image.onerror = done
    image.src = '/portrait-lines.png'

    return () => {
      image.onload = null
      image.onerror = null
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <canvas
      ref={ref}
      width={portraitSize.width}
      height={portraitSize.height}
      role="img"
      aria-label="Line drawing of Ahmed Naoum"
      className="h-auto w-full text-ink"
    />
  )
}
