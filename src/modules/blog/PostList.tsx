import { ArrowRightIcon } from '@phosphor-icons/react/dist/ssr'
import Link from 'next/link'
import { Reveal } from '@/features/motion'
import { formatDate } from '@/lib/format'
import { posts } from './data'

export function PostList() {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug} className="ink-rule py-8">
          <Reveal className="space-y-2">
            <h2 className="item-title">
              <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">
                {post.title}
              </Link>
            </h2>
            <p className="text-muted">{post.description}</p>
            {post.date && (
              <p className="text-small text-muted">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </p>
            )}
            <Link
              href={`/blog/${post.slug}`}
              aria-label={`Read ${post.title}`}
              className="inline-flex min-h-11 items-center gap-2 text-small text-accent underline underline-offset-4"
            >
              Read more <ArrowRightIcon aria-hidden />
            </Link>
          </Reveal>
        </li>
      ))}
    </ul>
  )
}
