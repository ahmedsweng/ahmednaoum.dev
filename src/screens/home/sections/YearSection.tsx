import { ExternalLink } from '@/components/ui/ExternalLink'
import { ThreadVia } from '@/features/thread'
import { site, socials } from '@/lib/site'
import { ContributionGraph } from '@/modules/contributions'
import { dailyTools } from '@/modules/profile'

const list = new Intl.ListFormat('en')

export function YearSection() {
  return (
    <section id="year" aria-labelledby="year-title" className="pt-32">
      <h2 id="year-title" className="section-title mb-10 text-right">
        A year on <ExternalLink href={socials.github}>GitHub</ExternalLink>
      </h2>
      <ContributionGraph user={site.github} />
      <ThreadVia side="right" />
      <p className="mx-auto max-w-2xl pt-24 text-center font-display text-title text-muted">
        Most days I work with {list.format(dailyTools)}.
      </p>
      <ThreadVia side="right" />
    </section>
  )
}
