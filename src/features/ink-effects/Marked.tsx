'use client'

import { type ReactNode, useRef } from 'react'
import { useSeen } from '@/lib/useSeen'

/** Words the pen goes back to underline as they come into view. */
export function Marked({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const seen = useSeen(ref)

  return (
    <mark ref={ref} className="marked" data-seen={seen || undefined}>
      {children}
    </mark>
  )
}
