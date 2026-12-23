import type { ReactNode } from 'react'

/** A link out of the site, marked with a small drawn arrow: go and check. */
export function ExternalLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={`ink-under ${className}`}>
      {children}
      <svg
        viewBox="0 0 12 12"
        aria-hidden="true"
        className="ml-1 inline-block size-[0.6em] fill-none stroke-accent"
      >
        <path d="M2 10C4 8 7 5 10 2M4 2C6 2.4 8 1.6 10 2C10.4 4 9.6 6 10 8" strokeWidth="1.5" />
      </svg>
    </a>
  )
}
