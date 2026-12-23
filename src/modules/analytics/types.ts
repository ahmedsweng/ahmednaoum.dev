export type Day = { date: string; visitors: number; pageviews: number }
export type Source = { name: string; visitors: number }
export type Country = { code: string; name: string; visitors: number; share: number }

type Analytics = {
  visitors: number
  pageviews: number
  days: Day[]
  sources: Source[]
  countries: Country[]
}

export type AnalyticsResult =
  { status: 'ok'; data: Analytics } | { status: 'not-connected' } | { status: 'unavailable' }
