import type { ReactNode } from 'react'

/** Remounted on every navigation, so each page fades in. */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>
}
