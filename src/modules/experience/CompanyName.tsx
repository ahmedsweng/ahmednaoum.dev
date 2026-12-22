import { ExternalLink } from '@/components/ui/ExternalLink'
import type { Role } from './data'

/** The company, linked where there is something to check. */
export function CompanyName({ role }: { role: Role }) {
  return role.url ? <ExternalLink href={role.url}>{role.company}</ExternalLink> : role.company
}
