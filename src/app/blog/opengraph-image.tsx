import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'

export const alt = `Writing by ${site.name}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOgImage({ label: 'Blog', title: 'Writing', text: `Notes by ${site.name}.` })
}
