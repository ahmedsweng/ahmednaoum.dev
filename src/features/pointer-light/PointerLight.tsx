'use client'

import { useEffect, useRef } from 'react'

/** The paper texture lit up around the mouse. */
export function PointerLight() {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const layer = ref.current
    if (!layer) return
    const move = ({ clientX, clientY, pointerType }: PointerEvent) => {
      if (pointerType !== 'mouse') return
      layer.style.setProperty('--pointer-x', `${clientX}px`)
      layer.style.setProperty('--pointer-y', `${clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <div ref={ref} aria-hidden="true" className="pointer-light" />
}
