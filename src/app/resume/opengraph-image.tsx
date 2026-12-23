import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'

export const alt = `Resume of ${site.name}`
export const size = ogSize
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return renderOgImage({ label: 'Resume', title: site.name, text: site.role, art: 'portrait' })
}
