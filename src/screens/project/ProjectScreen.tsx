import { ArrowLeftIcon, GithubLogoIcon, GlobeIcon } from '@phosphor-icons/react/dist/ssr'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Mdx } from '@/components/ui/Mdx'
import { Container } from '@/components/ui/Section'
import { findProject, ProjectCover } from '@/modules/projects'

export function ProjectScreen({ slug }: { slug: string }) {
  const project = findProject(slug)
  if (!project) notFound()

  return (
    <Container className="space-y-8 pt-16 sm:pt-28">
      <ButtonLink href="/projects" variant="text" className="-ml-4">
        <ArrowLeftIcon aria-hidden /> All projects
      </ButtonLink>
      <ProjectCover
        slug={project.slug}
        title={project.title}
        color={project.color}
        cover={project.cover}
        priority
      />
      <div data-stagger className="space-y-4">
        <h1 className="page-title">{project.title}</h1>
        <p className="text-lead text-muted">{project.description}</p>
      </div>
      <Mdx code={project.mdx} />
      <dl className="ink-rule grid gap-6 pt-8 sm:grid-cols-3">
        {[
          ['Role', project.role],
          ['Timeline', project.timeline],
          ['Stack', project.stack.join(', ')],
        ].map(([term, value]) => (
          <div key={term}>
            <dt className="text-small text-muted">{term}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      {(project.url || project.repository) && (
        <div className="flex flex-wrap gap-2">
          {project.url && (
            <ButtonLink href={project.url} variant="quiet">
              <GlobeIcon aria-hidden /> Visit the site
            </ButtonLink>
          )}
          {project.repository && (
            <ButtonLink href={project.repository} variant="quiet">
              <GithubLogoIcon aria-hidden /> Source code
            </ButtonLink>
          )}
        </div>
      )}
    </Container>
  )
}
