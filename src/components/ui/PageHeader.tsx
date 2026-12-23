import type { ReactNode } from 'react'
import { Container } from './Section'

/** The top of every page except home. */
export function PageHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <header className="pt-16 pb-8 sm:pt-28">
      <Container>
        <div data-stagger className="space-y-4">
          <h1 className="page-title">{title}</h1>
          {children && <p className="max-w-2xl text-lead text-muted">{children}</p>}
        </div>
      </Container>
    </header>
  )
}
