'use client'

import { type ReactNode, useEffect, useId, useRef } from 'react'
import {
  type Box,
  joinThread,
  type Piece,
  type Point,
  placePath,
  type Sample,
  samplePath,
} from './path'

const NARROW = 768
const SVG = 'http://www.w3.org/2000/svg'
const RAIL = 12
const MARGIN = 24
/** How far down the viewport the pen tip sits. */
const PEN_AT = 0.82
/** Fastest the pen travels, in line pixels per frame, so a flick still reads as drawing. */
const TOP_SPEED = 90
/** At the top of the page the arrow stops this far above the bottom edge, in sight. */
const IN_SIGHT = 96

function measure(wrapper: HTMLElement) {
  const origin = wrapper.getBoundingClientRect()
  const boxOf = (element: Element): Box => {
    const rect = element.getBoundingClientRect()
    return {
      x: rect.x - origin.x,
      y: rect.y - origin.y,
      width: rect.width,
      height: rect.height,
    }
  }
  const narrow = window.innerWidth < NARROW
  let start: Point = [origin.width / 2, 0]
  let heading: Point | undefined
  const pieces: Piece[] = []

  for (const element of wrapper.querySelectorAll<HTMLElement>('[data-thread]')) {
    const box = boxOf(element)
    const {
      thread,
      d = '',
      view = '',
      fit,
      side,
      at = '0 0',
      toward,
      direct,
      color,
    } = element.dataset
    if (thread === 'origin') {
      const [x = 0, y = 0] = at.split(' ').map(Number)
      start = [box.x + box.width * x, box.y + box.height * y]
      if (toward) heading = toward.split(' ').map(Number) as Point
    } else if (thread === 'via') {
      if (narrow) continue
      const x = side === 'left' ? MARGIN : origin.width - MARGIN
      pieces.push({ d: `M${x} ${box.y}` })
    } else {
      const [width = 1, height = 1] = view.split(' ').map(Number)
      const placed = placePath(d, [width, height], box, fit === 'stretch' ? 'stretch' : 'contain')
      pieces.push({ d: placed, direct: direct !== undefined, color })
    }
  }

  return { strokes: joinThread(start, pieces, narrow ? RAIL : undefined, heading), start }
}

/**
 * One continuous line through everything marked `data-thread` inside it, drawn as the
 * reader scrolls. It waits for the intro, and is drawn in full when motion is reduced.
 */
export function Thread({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null)
  const strokes = useRef<SVGGElement>(null)
  const arrow = useRef<SVGGElement>(null)
  const invite = useRef<HTMLButtonElement>(null)
  const blend = useRef<SVGLinearGradientElement>(null)
  const gradient = useId()

  useEffect(() => {
    const root = wrapper.current
    const line = strokes.current
    // No path geometry (old browsers, test DOMs): leave the page without the line.
    if (!root || !line || !window.SVGGeometryElement) return

    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let samples: Sample[] = []
    let total = 0
    let shown = 0
    let parts: { path: SVGPathElement; from: number; length: number }[] = []
    let frame = 0
    let scrolled = false

    const target = () => {
      if (still.matches) return total
      if (document.documentElement.dataset.intro === 'playing') return 0
      const atEnd = window.scrollY + window.innerHeight >= document.body.scrollHeight - 8
      if (atEnd) return total
      // At the top the pen runs further down, so the arrow sits near the bottom of the screen.
      const reach =
        window.scrollY > 40 ? window.innerHeight * PEN_AT : window.innerHeight - IN_SIGHT
      const edge = reach - root.getBoundingClientRect().top
      const reached = samples.findLast(([y]) => y <= edge)?.[1] ?? 0
      return Math.max(reached, Math.min(24, total))
    }

    /** Puts the arrowhead on the pen tip, and the invitation beside it at the top. */
    const point = () => {
      const index = samples.findIndex(([, length]) => length >= shown)
      const here = samples[index]
      const before = samples[Math.max(0, index - 3)]
      // The invitation is for someone who has not scrolled yet, and never comes back.
      scrolled ||= window.scrollY > 40
      const inviting = !scrolled && !still.matches && shown > 0 && !!here && !!before
      arrow.current?.style.setProperty('display', inviting ? '' : 'none')
      if (invite.current) invite.current.hidden = !inviting
      if (!inviting) return
      const [, , x, y] = here
      const angle = (Math.atan2(y - before[3], x - before[2]) * 180) / Math.PI - 90
      arrow.current?.setAttribute('transform', `translate(${x} ${y}) rotate(${angle})`)
      const button = invite.current
      if (button) {
        // Centred under the arrow, so the words never sit on the line.
        const left = Math.max(8, x - button.offsetWidth / 2)
        button.style.translate = `${left}px ${y + 14}px`
      }
    }

    // The tip eases towards its target so it moves like a pen, not a scrollbar.
    const tick = () => {
      const goal = target()
      // After a long jump the pen lands nearby, rather than walking the whole page to get there.
      if (shown > 0) shown = Math.max(shown, goal - window.innerHeight * 1.5)
      const step = Math.max(-TOP_SPEED, Math.min(TOP_SPEED, (goal - shown) * 0.09))
      shown = still.matches || Math.abs(goal - shown) < 1 ? goal : shown + step
      for (const { path, from, length } of parts) {
        const part = Math.min(length, Math.max(0, shown - from))
        path.style.strokeDasharray = `${part} ${length + 1}`
        path.style.visibility = part > 0 ? 'visible' : 'hidden'
      }
      point()
      frame = shown === goal ? 0 : requestAnimationFrame(tick)
    }
    const draw = () => {
      frame ||= requestAnimationFrame(tick)
    }

    const build = () => {
      const { strokes: drawn, start } = measure(root)
      // The line leaves the portrait in its ink and turns into the accent on the way down.
      blend.current?.setAttribute('y1', String(start[1]))
      blend.current?.setAttribute('y2', String(start[1] + 220))
      total = 0
      parts = drawn.map(({ d, color }) => {
        const path = document.createElementNS(SVG, 'path')
        path.setAttribute('d', d)
        if (color) path.style.stroke = color
        const part = { path, from: total, length: path.getTotalLength() }
        total += part.length
        return part
      })
      line.replaceChildren(...parts.map((part) => part.path))
      samples = samplePath(drawn.map((stroke) => stroke.d).join(''))
      // Our straight-step lengths run slightly short of the browser's.
      const scale = total / (samples.at(-1)?.[1] || total)
      for (const sample of samples) sample[1] *= scale
      draw()
    }

    const resize = new ResizeObserver(build)
    resize.observe(root)
    const intro = new MutationObserver(draw)
    intro.observe(document.documentElement, { attributeFilter: ['data-intro'] })
    window.addEventListener('scroll', draw, { passive: true })
    still.addEventListener('change', draw)

    return () => {
      cancelAnimationFrame(frame)
      resize.disconnect()
      intro.disconnect()
      window.removeEventListener('scroll', draw)
      still.removeEventListener('change', draw)
    }
  }, [])

  return (
    <div ref={wrapper} data-thread-root className="relative isolate">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 size-full overflow-visible"
      >
        <linearGradient ref={blend} id={gradient} gradientUnits="userSpaceOnUse" x1="0" x2="0">
          <stop offset="0" stopColor="var(--ink)" />
          <stop offset="1" stopColor="var(--accent)" />
        </linearGradient>
        <g
          ref={strokes}
          className="fill-none"
          stroke={`url(#${gradient})`}
          strokeWidth={2.25}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <g ref={arrow} style={{ display: 'none' }}>
          <path
            d="M-9 -11L0 1L9 -11"
            className="thread-nudge fill-none stroke-accent"
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </svg>
      <button
        ref={invite}
        type="button"
        hidden
        onClick={() => window.scrollBy({ top: window.innerHeight * 0.75, behavior: 'smooth' })}
        className="absolute top-0 left-0 z-10 min-h-11 cursor-pointer whitespace-nowrap font-display text-lead text-ink italic max-md:hidden"
      >
        scroll, I&rsquo;m not done
      </button>
      {children}
    </div>
  )
}
