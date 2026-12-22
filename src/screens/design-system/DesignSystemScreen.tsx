import { ButtonLink } from '@/components/ui/ButtonLink'
import { PageHeader } from '@/components/ui/PageHeader'
import { Section } from '@/components/ui/Section'

const colors = [
  ['paper', 'bg-paper', 'Page background'],
  ['surface', 'bg-surface', 'Raised areas'],
  ['ink', 'bg-ink', 'Text and solid buttons'],
  ['muted', 'bg-muted', 'Secondary text'],
  ['line', 'bg-line', 'Borders'],
  ['accent', 'bg-accent', 'Drawings and links'],
]

const type = [
  ['page-title', 'Page title'],
  ['section-title', 'Section title'],
  ['item-title', 'Item title'],
  ['text-body', 'Body text'],
  ['text-small text-muted', 'Dates and small print'],
]

export function DesignSystemScreen() {
  return (
    <>
      <PageHeader title="Design system">
        The colours, type and buttons this site is built from.
      </PageHeader>
      <Section id="colours" title="Colours">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {colors.map(([name, swatch, use]) => (
            <li key={name}>
              <div className={`h-20 rounded-base border border-line ${swatch}`} />
              <p className="mt-2 font-medium">{name}</p>
              <p className="text-small text-muted">{use}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="type" title="Type">
        <ul className="divide-y divide-line">
          {type.map(([className, sample]) => (
            <li
              key={className}
              className="flex flex-wrap items-baseline justify-between gap-2 py-4"
            >
              <span className={className}>{sample}</span>
              <code className="text-small text-muted">{className}</code>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="buttons" title="Buttons">
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="#buttons">Solid</ButtonLink>
          <ButtonLink href="#buttons" variant="quiet">
            Quiet
          </ButtonLink>
          <ButtonLink href="#buttons" variant="text">
            Text
          </ButtonLink>
        </div>
      </Section>
    </>
  )
}
