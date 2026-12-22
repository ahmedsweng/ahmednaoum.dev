import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'
import { featured, projectDrawings } from '@/modules/projects'

export const alt = `Projects by ${site.name}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpenGraphImage() {
  const drawing = projectDrawings[featured[0]?.slug ?? '']
  return renderOgImage({
    label: 'Projects',
    title: 'Things I built',
    text: `By ${site.name}.`,
    art: drawing && { drawing },
  })
}
