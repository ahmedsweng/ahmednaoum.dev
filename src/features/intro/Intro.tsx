'use client'

import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react'

/** The intro's child fires this, bubbling, once its drawing is complete. */
export const DRAWN_EVENT = 'intro:drawn'

const EASE = 'cubic-bezier(0.76, 0, 0.24, 1)'

/**
 * Full-screen entrance, shown once per page load. It waits for its drawing to finish,
 * flies it onto the matching `[data-intro-target]` (when the page has one) and leaves.
 */
export function Intro({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null)
  const art = useRef<HTMLDivElement>(null)
  const leaving = useRef(false)
  const [done, setDone] = useState(false)

  const finish = useCallback(() => {
    document.documentElement.dataset.intro = 'done'
    setDone(true)
  }, [])

  const leave = useCallback(() => {
    if (leaving.current) return
    leaving.current = true
    const from = art.current?.getBoundingClientRect()
    const to = document.querySelector('[data-intro-target]')?.getBoundingClientRect()
    if (!overlay.current?.animate || !art.current || !from?.width) return finish()

    const visibleTarget = to && to.width > 0 && to.top < window.innerHeight
    art.current.animate(
      visibleTarget
        ? [
            { transform: 'none' },
            {
              transform: `translate(${to.x + to.width / 2 - from.x - from.width / 2}px, ${to.y + to.height / 2 - from.y - from.height / 2}px) scale(${to.width / from.width})`,
            },
          ]
        : [{ opacity: 1 }, { opacity: 0 }],
      { duration: 600, easing: EASE, fill: 'forwards' },
    )
    const fade = overlay.current.animate(
      [
        { backgroundColor: getComputedStyle(overlay.current).backgroundColor },
        { backgroundColor: 'transparent' },
      ],
      { duration: 600, easing: EASE, fill: 'forwards' },
    )
    fade.onfinish = finish
  }, [finish])

  useEffect(() => {
    const drawing = art.current
    const still =
      !overlay.current?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!drawing || still) return finish()

    let pause: ReturnType<typeof setTimeout>
    const onDrawn = () => {
      pause = setTimeout(leave, 150)
    }
    // Never hold the page hostage: a stalled drawing still lets the reader in.
    const stalled = setTimeout(leave, 5000)
    drawing.addEventListener(DRAWN_EVENT, onDrawn)
    window.addEventListener('keydown', leave)
    return () => {
      clearTimeout(pause)
      clearTimeout(stalled)
      drawing.removeEventListener(DRAWN_EVENT, onDrawn)
      window.removeEventListener('keydown', leave)
    }
  }, [finish, leave])

  if (done) return null

  return (
    <div ref={overlay} className="intro fixed inset-0 z-80 place-items-center bg-paper">
      <div ref={art} className="w-[min(80vw,26rem)]">
        {children}
      </div>
      <button
        type="button"
        onClick={leave}
        className="absolute right-6 bottom-6 min-h-11 cursor-pointer rounded-base px-4 text-small text-muted hover:text-ink"
      >
        Skip intro
      </button>
    </div>
  )
}
