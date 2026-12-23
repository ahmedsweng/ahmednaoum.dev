'use client'

import { useEffect, useState } from 'react'

const sections = [
  ['hello', 'Hi'],
  ['work', 'Work'],
  ['route', 'Route'],
  ['year', 'GitHub'],
  ['off', 'Off the clock'],
  ['contact', 'Say hi'],
] as const

/** Where you are on the line. */
export function SectionIndex() {
  const [current, setCurrent] = useState<string>('hello')

  useEffect(() => {
    // A thin band across the middle of the screen decides the current section.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) if (entry.isIntersecting) setCurrent(entry.target.id)
      },
      { rootMargin: '-45% 0px -54% 0px' },
    )
    for (const [id] of sections) {
      const section = document.getElementById(id)
      if (section) observer.observe(section)
    }
    return () => observer.disconnect()
  }, [])

  return (
    <nav
      aria-label="On this page"
      className="fixed top-1/2 left-6 z-20 hidden -translate-y-1/2 min-[1440px]:block"
    >
      <ul>
        {sections.map(([id, label]) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-current={current === id ? 'location' : undefined}
              className="group flex min-h-8 items-center gap-3 text-small text-muted hover:text-ink aria-[current]:text-ink"
            >
              <span className="h-px w-4 bg-line transition-all group-aria-[current]:h-0.5 group-aria-[current]:w-8 group-aria-[current]:bg-accent" />
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}
