import { DrawOnView } from '@/components/ui/DrawOnView'
import { loop } from '@/components/ui/drawings'
import { PageHeader } from '@/components/ui/PageHeader'
import { Container } from '@/components/ui/Section'

export function AgentSkillsScreen() {
  return (
    <>
      <PageHeader title="Agent skills">
        The skills behind my agentic workflow: how I hand work to coding agents, and how I check
        what comes back.
      </PageHeader>
      <Container>
        <figure className="mx-auto mt-12 max-w-sm text-center">
          <DrawOnView {...loop} seconds={2.4} className="h-44 text-accent" />
          <figcaption className="font-display text-title text-muted italic">
            Still being written. Soon.
          </figcaption>
        </figure>
      </Container>
    </>
  )
}
