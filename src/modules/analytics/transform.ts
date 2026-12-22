import type { Country, Day, Source } from './types'

type Row = { visitors: number; pageviews: number }

/**
 * The page is public, so only well-known sites are named. Anything else could be a
 * private or work hostname and is counted as "Other".
 */
const KNOWN_SOURCES: [name: string, hostname: RegExp][] = [
  ['Google', /(^|\.)google\.[a-z.]+$/],
  ['LinkedIn', /(^|\.)(linkedin\.com|lnkd\.in)$/],
  ['GitHub', /(^|\.)github\.com$/],
  ['Facebook', /(^|\.)facebook\.com$/],
  ['X', /(^|\.)(x\.com|twitter\.com|t\.co)$/],
]

export function toSources(rows: (Row & { referrerHostname?: string | null })[]): Source[] {
  const totals = new Map<string, number>()
  for (const { referrerHostname, visitors } of rows) {
    const host = referrerHostname?.toLowerCase() ?? ''
    const name = !host
      ? 'Direct'
      : (KNOWN_SOURCES.find(([, test]) => test.test(host))?.[0] ?? 'Other')
    totals.set(name, (totals.get(name) ?? 0) + visitors)
  }
  return [...totals]
    .map(([name, visitors]) => ({ name, visitors }))
    .sort(
      (a, b) => Number(a.name === 'Other') - Number(b.name === 'Other') || b.visitors - a.visitors,
    )
}

export function toCountries(
  rows: (Row & { country?: string | null })[],
  totalVisitors: number,
): Country[] {
  const names = new Intl.DisplayNames(['en'], { type: 'region' })
  return rows
    .flatMap(({ country, visitors }) =>
      country && /^[A-Z]{2}$/.test(country)
        ? [
            {
              code: country,
              name: names.of(country) ?? country,
              visitors,
              share: totalVisitors ? visitors / totalVisitors : 0,
            },
          ]
        : [],
    )
    .sort((a, b) => b.visitors - a.visitors)
}

/** The API skips days with no traffic; the chart needs every day. */
export function toDays(rows: (Row & { timestamp: string })[], since: Date, count: number): Day[] {
  const byDate = new Map(rows.map((row) => [row.timestamp.slice(0, 10), row]))
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(since.getTime() + index * 86_400_000).toISOString().slice(0, 10)
    const row = byDate.get(date)
    return { date, visitors: row?.visitors ?? 0, pageviews: row?.pageviews ?? 0 }
  })
}
