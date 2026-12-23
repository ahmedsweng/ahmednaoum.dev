import { Section } from '@/components/ui/Section'
import { CompanyName, roles } from '@/modules/experience'

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol>
        {roles.map((role) => (
          <li key={`${role.company}-${role.start}`} className="ink-spine pb-14 last:pb-0">
            <p className="text-small text-accent">{role.period}</p>
            <h3 className="item-title">
              <CompanyName role={role} />
            </h3>
            <p className="text-small text-ink">{role.title}</p>
            <ul className="mt-4 max-w-2xl list-disc space-y-2 pl-4 text-muted">
              {role.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
