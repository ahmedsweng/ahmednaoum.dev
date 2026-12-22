import { PageHeader } from '@/components/ui/PageHeader'
import { Container } from '@/components/ui/Section'
import { ProjectList, projects } from '@/modules/projects'

export function ProjectsScreen() {
  // Only the list's own fields cross to the client, not the compiled MDX.
  const items = projects.map(({ slug, title, description, year, color, cover }) => ({
    slug,
    title,
    description,
    year,
    color,
    cover,
  }))

  return (
    <>
      <PageHeader title="Projects">
        Work for an employer and things I built on my own time.
      </PageHeader>
      <Container>
        <ProjectList items={items} />
      </Container>
    </>
  )
}
