import { ogSize, renderOgImage } from '@/app/_og/renderOgImage'
import { site } from '@/lib/site'
import { findPost, posts } from '@/modules/blog'

export const alt = `A post by ${site.name}`
export const size = ogSize
export const contentType = 'image/png'

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const post = findPost((await params).slug)
  return renderOgImage({ label: 'Blog', title: post?.title ?? 'Writing', text: post?.description })
}
