import { ButtonLink } from '@/components/ui/ButtonLink'
import { Container } from '@/components/ui/Section'

export default function NotFound() {
  return (
    <Container className="space-y-6 py-24">
      <h1 className="page-title">Wrong lane</h1>
      <p className="text-muted">This page does not exist.</p>
      <ButtonLink href="/">Back home</ButtonLink>
    </Container>
  )
}
