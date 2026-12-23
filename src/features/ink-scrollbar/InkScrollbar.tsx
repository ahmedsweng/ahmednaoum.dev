'use client'

import { type PointerEvent as ReactPointerEvent, useEffect, useRef } from 'react'

const WAVE = `M10 0${Array.from({ length: 20 }, (_, i) => `Q${i % 2 ? 6 : 14} ${i * 50 + 25} 10 ${i * 50 + 50}`).join('')}`
/** Room for the knot at both ends of the track. */
const END = 16

/**
 * A scrollbar drawn with the same pen: the line inks in as you read and a knot marks your
 * place. Mouse users only. Keyboard, wheel and touch scrolling stay native.
 */
export function InkScrollbar() {
  const track = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const bar = track.current
    if (!bar || !window.matchMedia?.('(pointer: fine)').matches) return
    const root = document.documentElement

    const update = () => {
      const room = root.scrollHeight - window.innerHeight
      bar.hidden = room <= 0
      bar.style.setProperty('--read', String(room > 0 ? window.scrollY / room : 0))
    }

    root.classList.add('ink-scroll')
    const resize = new ResizeObserver(update)
    resize.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      root.classList.remove('ink-scroll')
      resize.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const drag = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.type === 'pointerdown') event.currentTarget.setPointerCapture(event.pointerId)
    else if (!event.currentTarget.hasPointerCapture(event.pointerId)) return
    event.preventDefault()
    const box = event.currentTarget.getBoundingClientRect()
    const share = Math.min(1, Math.max(0, (event.clientY - box.y - END) / (box.height - END * 2)))
    const room = document.documentElement.scrollHeight - window.innerHeight
    window.scrollTo({ top: share * room, behavior: 'instant' })
  }

  return (
    <div
      ref={track}
      hidden
      aria-hidden="true"
      onPointerDown={drag}
      onPointerMove={drag}
      className="group fixed top-3 right-1 bottom-3 z-60 w-5 cursor-grab touch-none select-none active:cursor-grabbing"
    >
      {['stroke-ink/15', 'stroke-accent [clip-path:inset(0_0_calc(100%-var(--read)*100%)_0)]'].map(
        (look) => (
          <svg
            key={look}
            aria-hidden="true"
            viewBox="0 0 20 1000"
            preserveAspectRatio="none"
            className={`absolute inset-x-0 top-4 h-[calc(100%-2rem)] w-5 fill-none ${look}`}
          >
            <path d={WAVE} vectorEffect="non-scaling-stroke" strokeWidth="1.5" />
          </svg>
        ),
      )}
      <svg
        aria-hidden="true"
        viewBox="0 0 20 32"
        className="absolute left-0 h-8 w-5 -translate-y-1/2 fill-paper stroke-accent transition-transform group-hover:scale-125"
        style={{ top: `calc(${END}px + var(--read) * (100% - ${END * 2}px))` }}
      >
        <path
          d="M10 1C10 7 8 9 10 11C18 9 20 20 12 23C3 25 0 14 10 11C13 16 9 22 10 31"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  )
}
