import type { CSSProperties } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { ExternalLink } from '@/components/ui/ExternalLink'
import { Reveal } from '@/features/motion'
import { ThreadShape } from '@/features/thread'
import {
  featured,
  PixelArt,
  ProjectMark,
  pen,
  projectDrawings,
  projectPixels,
} from '@/modules/projects'

export function WorkSection() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-24">
      <h2 id="work-title" className="section-title text-right">
        Selected work
      </h2>
      {featured.map((project, index) => {
        const { slug } = project
        const drawing = projectDrawings[slug]
        if (!drawing) return null
        const pixels = projectPixels[slug]
        const textFirst = index % 2 === 1
        return (
          <article
            key={slug}
            style={{ '--mark': pen(project.color) } as CSSProperties}
            className="grid items-center gap-10 py-14 md:grid-cols-2 md:gap-20 md:py-24"
          >
            <Reveal className={`space-y-4 ${textFirst ? '' : 'md:order-2'}`}>
              <div className="flex items-center gap-3">
                <ProjectMark color={project.color} drawing={drawing} pixels={pixels} />
                <h3 className="item-title">{project.title}</h3>
              </div>
              <p className="max-w-sm text-muted">{project.description}</p>
              <p className="text-small text-muted">
                {project.role}, {project.stack.slice(0, 3).join(', ')}
              </p>
              <div className="flex flex-wrap items-center gap-x-6">
                <ButtonLink
                  href={`/projects/${slug}`}
                  variant="quiet"
                  aria-label={`Read about ${project.title}`}
                >
                  Read about it
                </ButtonLink>
                {project.url && (
                  <ExternalLink href={project.url} className="text-small text-muted">
                    See it live
                  </ExternalLink>
                )}
              </div>
            </Reveal>
            <div
              className={`relative w-full justify-self-center ${index === 0 ? 'max-w-md' : 'max-w-sm'}`}
            >
              <ThreadShape drawing={drawing} color={pen(project.color)} className="aspect-square" />
              {pixels && (
                <Reveal className="absolute inset-0">
                  <PixelArt pixels={pixels} className="size-full" />
                </Reveal>
              )}
            </div>
          </article>
        )
      })}
      <div className="text-right">
        <ButtonLink href="/projects" variant="quiet">
          All projects
        </ButtonLink>
      </div>
    </section>
  )
}
