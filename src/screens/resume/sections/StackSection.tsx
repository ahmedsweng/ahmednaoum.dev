import { Section } from '@/components/ui/Section'
import { acrossTheStack, heading, stack } from '@/modules/profile'

function SkillList({ skills }: { skills: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-1 text-muted">
      {skills.map((skill) => (
        <li key={skill}>{skill}</li>
      ))}
    </ul>
  )
}

/** The stack as one line going down: solid as far as I have been, dashed beyond. */
export function StackSection() {
  return (
    <Section id="stack" title="Down the stack">
      <ol>
        {stack.map((layer) => (
          <li key={layer.title} className="ink-spine pb-10">
            <h3 className="item-title mb-2">{layer.title}</h3>
            <SkillList skills={layer.skills} />
          </li>
        ))}
        <li className="ink-spine ink-spine-ahead pb-4">
          <h3 className="item-title mb-2 text-accent">{heading}</h3>
          <p className="text-muted">Where I am heading next.</p>
        </li>
      </ol>
      <dl className="ink-rule mt-14 grid gap-x-6 gap-y-6 pt-10 sm:grid-cols-[10rem_1fr]">
        {acrossTheStack.map((layer) => (
          <div key={layer.title} className="contents">
            <dt className="font-medium">{layer.title}</dt>
            <dd>
              <SkillList skills={layer.skills} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
