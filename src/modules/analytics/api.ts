import { toCountries, toDays, toSources } from './transform'
import type { AnalyticsResult } from './types'

const API = 'https://api.vercel.com/v1/query/web-analytics/visits'
export const PERIOD_DAYS = 30

/** Server only: reads the access token from the environment. */
export async function getAnalytics(now = new Date()): Promise<AnalyticsResult> {
  const token = process.env.VERCEL_ANALYTICS_TOKEN
  const projectId = process.env.VERCEL_PROJECT_ID
  if (!token || !projectId) return { status: 'not-connected' }

  const today = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  const since = new Date(today - (PERIOD_DAYS - 1) * 86_400_000)

  const query = async <T>(path: 'count' | 'aggregate', by?: string): Promise<T> => {
    const params = new URLSearchParams({
      projectId,
      since: since.toISOString(),
      until: now.toISOString(),
    })
    if (process.env.VERCEL_TEAM_ID) params.set('teamId', process.env.VERCEL_TEAM_ID)
    if (by) {
      params.set('by', by)
      params.set('limit', '100')
    }
    const response = await fetch(`${API}/${path}?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(20_000),
    })
    if (!response.ok) throw new Error(`Vercel answered ${response.status}`)
    return (await response.json()).data as T
  }

  try {
    const [total, days, referrers, countries] = await Promise.all([
      query<{ visitors: number; pageviews: number }>('count'),
      query<Parameters<typeof toDays>[0]>('aggregate', 'day'),
      query<Parameters<typeof toSources>[0]>('aggregate', 'referrerHostname'),
      query<Parameters<typeof toCountries>[0]>('aggregate', 'country'),
    ])
    return {
      status: 'ok',
      data: {
        visitors: total.visitors,
        pageviews: total.pageviews,
        days: toDays(days, since, PERIOD_DAYS),
        sources: toSources(referrers),
        countries: toCountries(countries, total.visitors),
      },
    }
  } catch (error) {
    // The query string is not logged: it carries project and team ids.
    console.warn(`Analytics unavailable: ${error instanceof Error ? error.message : error}`)
    return { status: 'unavailable' }
  }
}
