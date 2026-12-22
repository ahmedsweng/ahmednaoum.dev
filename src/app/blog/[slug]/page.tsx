import type { Metadata } from 'next'
import { findPost, posts } from '@/modules/blog'
import { PostScreen } from '@/screens/post/PostScreen'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findPost((await params).slug)
  return { title: item?.title, description: item?.description }
}

export default async function Page({ params }: Props) {
  return <PostScreen slug={(await params).slug} />
}
