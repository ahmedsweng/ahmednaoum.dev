'use client'

import { type ReactNode, useRef } from 'react'
import { useSeen } from '@/lib/useSeen'

/** Fades its children in once, the first time they scroll into view. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const shown = useSeen(ref)

  return (
    <div ref={ref} data-reveal={shown ? 'shown' : 'hidden'} className={className}>
      {children}
    </div>
  )
}
