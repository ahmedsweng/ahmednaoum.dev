import { ThreadShape, ThreadVia } from '@/features/thread'
import { CompanyName, roles } from '@/modules/experience'
import { knot } from '../drawings'

export function RouteSection() {
  return (
    <section id="route" aria-labelledby="route-title" className="pt-10">
      <ThreadVia side="left" />
      <h2 id="route-title" className="section-title mt-24">
        The route so far
      </h2>
      <ThreadVia side="left" />
      {/* One row per role: the line ties a knot at each, however many there are. */}
      <ol className="mt-16">
        {roles.map((role, index) => (
          <li
            key={`${role.company}-${role.start}`}
            className="grid grid-cols-[2.5rem_1fr] gap-x-4 sm:grid-cols-[4rem_1fr] sm:gap-x-6"
          >
            <ThreadShape drawing={knot} direct={index > 0} className="min-h-24" />
            <div className="space-y-2 pb-12">
              <p className="pt-2 text-small text-accent">{role.period}</p>
              <h3 className="font-display text-title">
                <CompanyName role={role} />
              </h3>
              <p className="text-small text-ink">{role.title}</p>
              <p className="max-w-xl text-muted">{role.summary}</p>
            </div>
          </li>
        ))}
      </ol>
      <ThreadVia side="left" />
    </section>
  )
}
