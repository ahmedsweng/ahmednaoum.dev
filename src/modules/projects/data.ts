import { allProjects, type Project } from 'content-collections'

export const projects: Project[] = allProjects
  .filter((project) => project.published)
  .sort((a, b) => a.order - b.order)

/** The ones on the home page, in the order it shows them. */
export const featured = projects
  .flatMap((project) =>
    project.featured === undefined ? [] : [{ ...project, featured: project.featured }],
  )
  .sort((a, b) => a.featured - b.featured)

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug)
}
