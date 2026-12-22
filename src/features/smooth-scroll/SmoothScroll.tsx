'use client'

import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import 'lenis/dist/lenis.css'

/**
 * Softens wheel and trackpad scrolling so the line draws at a readable pace, and opens every
 * page at its top. Touch is untouched, and softening stays off when motion is reduced.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null)
  const pathname = usePathname()
  const last = useRef(pathname)

  useEffect(() => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!still) {
      lenis.current = new Lenis({
        autoRaf: true,
        anchors: true,
        lerp: 0.09,
        wheelMultiplier: 0.8,
        allowNestedScroll: true,
      })
    }
    // A link to the page you are on takes you back to the top of it.
    const top = (event: MouseEvent) => {
      const link = (event.target as Element).closest('a')
      if (!link || link.target || link.href !== window.location.href || link.hash) return
      if (lenis.current) lenis.current.scrollTo(0)
      else window.scrollTo(0, 0)
    }
    document.addEventListener('click', top)
    return () => {
      document.removeEventListener('click', top)
      lenis.current?.destroy()
    }
  }, [])

  useEffect(() => {
    if (last.current === pathname) return
    last.current = pathname
    if (window.location.hash) return
    // Drop any scroll still gliding from the page before.
    lenis.current?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return null
}
