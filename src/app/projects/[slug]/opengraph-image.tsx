import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'
import { findProject, projectDrawings, projectPixels, projects } from '@/modules/projects'

export const alt = `A project by ${site.name}`
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = findProject(slug)
  const drawing = projectDrawings[slug]
  return renderOgImage({
    label: 'Project',
    title: project?.title ?? 'Project',
    text: project?.description,
    art: drawing && { drawing, color: project?.color, pixels: projectPixels[slug] },
  })
}
