import { useEffect, useState } from 'react'

/** Ignore jitter smaller than this. */
const SLACK = 6
/** The bar always shows this near the top. */
const TOP = 80

/** True while the reader is scrolling down, away from the top of the page. */
export function useHideOnScroll() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < SLACK && y > TOP) return
      setHidden(y > TOP && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return hidden
}
