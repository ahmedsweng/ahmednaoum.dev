import type { Metadata } from 'next'
import { getAnalytics } from '@/modules/analytics'
import { AnalyticsScreen } from '@/screens/analytics/AnalyticsScreen'

export const metadata: Metadata = {
  title: 'Analytics',
  description: 'Who visited this site, and from where.',
}
export const revalidate = 3600

export default async function Page() {
  return <AnalyticsScreen result={await getAnalytics()} />
}
