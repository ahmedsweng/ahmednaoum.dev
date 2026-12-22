import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'

export const alt = `${site.name}, ${site.role}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOgImage({
    label: site.role,
    title: site.name,
    text: 'Moving into database internals.',
    art: 'portrait',
  })
}
