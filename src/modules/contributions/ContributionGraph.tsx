import { parseContributions } from './parse'
import { toWeeks } from './weeks'
import { YearLine } from './YearLine'

async function getContributions(user: string) {
  try {
    const response = await fetch(`https://github.com/users/${user}/contributions`, {
      next: { revalidate: 86_400 },
      signal: AbortSignal.timeout(20_000),
    })
    if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
    return parseContributions(await response.text())
  } catch (error) {
    console.warn(`Contribution graph unavailable: ${error}`)
    return null
  }
}

export async function ContributionGraph({ user }: { user: string }) {
  const data = await getContributions(user)
  const profile = `https://github.com/${user}`

  if (!data?.days.length) {
    return (
      <p className="text-muted">
        The graph could not load.{' '}
        <a href={profile} className="text-accent underline underline-offset-4">
          See my activity on GitHub
        </a>
        .
      </p>
    )
  }

  return (
    <figure>
      <YearLine weeks={toWeeks(data.days)} />
      <figcaption className="mt-1 text-small text-muted">
        <a href={profile} className="underline underline-offset-4 hover:text-ink">
          {data.total ?? 'My'} contributions on GitHub in the last year
        </a>
      </figcaption>
    </figure>
  )
}
