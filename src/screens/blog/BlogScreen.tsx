import { PageHeader } from '@/components/ui/PageHeader'
import { Container } from '@/components/ui/Section'
import { PostList, posts } from '@/modules/blog'

export function BlogScreen() {
  return (
    <>
      <PageHeader title="Blog">Notes on building software and growing as a developer.</PageHeader>
      <Container>
        {posts.length > 0 ? (
          <PostList />
        ) : (
          <p className="font-display text-title text-muted italic">
            Work in progress. The first post is still being written.
          </p>
        )}
      </Container>
    </>
  )
}
