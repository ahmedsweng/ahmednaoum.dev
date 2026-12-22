import { allPosts, type Post } from 'content-collections'

export const posts: Post[] = allPosts
  .filter((post) => post.published)
  .sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))

export function findPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug)
}
