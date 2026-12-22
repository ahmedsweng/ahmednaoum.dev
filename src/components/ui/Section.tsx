import type { ReactNode } from 'react'

export function Container({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <div className={`mx-auto w-full max-w-[59rem] px-6 ${className}`}>{children}</div>
}

/** Every titled band on every page: same gap above, same gap under the title. */
export function Section({
  id,
  title,
  children,
}: {
  id: string
  title: string
  children: ReactNode
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mt-24 sm:mt-36">
      <Container>
        <h2 id={`${id}-title`} className="section-title mb-8">
          {title}
        </h2>
        {children}
      </Container>
    </section>
  )
}
