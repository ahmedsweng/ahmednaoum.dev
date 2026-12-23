import { FilePdfIcon } from '@phosphor-icons/react/dist/ssr'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { PageHeader } from '@/components/ui/PageHeader'
import { Container, Section } from '@/components/ui/Section'
import { Marked } from '@/features/ink-effects'
import { site, socials } from '@/lib/site'
import { howIWork } from '@/modules/profile'
import { ExperienceSection } from './sections/ExperienceSection'
import { StackSection } from './sections/StackSection'

const contacts = [
  { label: site.email, href: socials.email },
  { label: 'WhatsApp', href: socials.whatsapp },
  { label: 'GitHub', href: socials.github },
  { label: 'LinkedIn', href: socials.linkedin },
]

export function ResumeScreen() {
  return (
    <>
      <PageHeader title="Resume">
        Product engineer, moving into <Marked>database internals</Marked>. I build web products end
        to end: the interface, the API behind it and the data model under that.
      </PageHeader>
      <Container>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <ButtonLink href={site.resume} target="_blank" rel="noreferrer" prefetch={false}>
            <FilePdfIcon aria-hidden /> Open the PDF
          </ButtonLink>
          {contacts.map((contact) => (
            <ButtonLink key={contact.label} href={contact.href} variant="text">
              {contact.label}
            </ButtonLink>
          ))}
        </div>
      </Container>
      <Section id="how" title="How I work">
        <p className="max-w-2xl text-lead text-muted">{howIWork}</p>
      </Section>
      <ExperienceSection />
      <StackSection />
      <Section id="education" title="Education">
        <h3 className="item-title">
          <ExternalLink href="https://www.lagh-univ.dz">
            Amar Telidji University, Laghouat
          </ExternalLink>
        </h3>
        <p className="mt-2 max-w-2xl text-muted">
          Master&rsquo;s in Computer Science, Cybersecurity. Five-year integrated program, expected
          June 2027.
        </p>
        <p className="mt-6 text-muted">I speak Arabic, English and French.</p>
      </Section>
    </>
  )
}
