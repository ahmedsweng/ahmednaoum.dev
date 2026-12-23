import { ArrowLeftIcon } from '@phosphor-icons/react/dist/ssr'
import { notFound } from 'next/navigation'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Mdx } from '@/components/ui/Mdx'
import { Container } from '@/components/ui/Section'
import { formatDate } from '@/lib/format'
import { findPost } from '@/modules/blog'

export function PostScreen({ slug }: { slug: string }) {
  const post = findPost(slug)
  if (!post) notFound()

  return (
    <Container className="space-y-8 pt-16 sm:pt-28">
      <ButtonLink href="/blog" variant="text" className="-ml-4">
        <ArrowLeftIcon aria-hidden /> All posts
      </ButtonLink>
      <article className="space-y-8">
        <div data-stagger className="space-y-3">
          <h1 className="page-title">{post.title}</h1>
          {post.date && (
            <p className="text-small text-muted">
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </p>
          )}
        </div>
        <Mdx code={post.mdx} />
      </article>
    </Container>
  )
}
