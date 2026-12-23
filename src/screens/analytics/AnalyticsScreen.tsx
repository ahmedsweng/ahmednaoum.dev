import { PageHeader } from '@/components/ui/PageHeader'
import { Container, Section } from '@/components/ui/Section'
import {
  type AnalyticsResult,
  CountryList,
  CountryMap,
  PERIOD_DAYS,
  SourceList,
  VisitorsChart,
} from '@/modules/analytics'

export function AnalyticsScreen({ result }: { result: AnalyticsResult }) {
  return (
    <>
      <PageHeader title="Visitors">
        Who visited in the last {PERIOD_DAYS} days, and from where.
      </PageHeader>
      {result.status !== 'ok' ? (
        <Container>
          <p className="rounded-base border border-line p-6 text-muted">
            {result.status === 'not-connected'
              ? 'Visitor numbers are not connected yet.'
              : 'Visitor numbers could not load. Please try again later.'}
          </p>
        </Container>
      ) : (
        <>
          <Container className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 pt-8">
              <div>
                <h2 className="section-title">Daily visitors</h2>
                <p className="text-small text-muted">Days are in UTC. Today is still counting.</p>
              </div>
              <dl className="flex gap-8">
                {[
                  { term: 'Visitors', value: result.data.visitors },
                  { term: 'Page views', value: result.data.pageviews },
                ].map(({ term, value }) => (
                  <div key={term}>
                    <dt className="text-small text-muted">{term}</dt>
                    <dd className="text-title font-semibold">{value.toLocaleString('en-US')}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <VisitorsChart days={result.data.days} />
            {result.data.sources.length > 0 && <SourceList sources={result.data.sources} />}
          </Container>
          {result.data.countries.length > 0 && (
            <Section id="countries" title="Countries">
              <div className="grid gap-10 lg:grid-cols-[1fr_18rem] lg:items-start">
                <CountryMap countries={result.data.countries} />
                <CountryList countries={result.data.countries} />
              </div>
            </Section>
          )}
        </>
      )}
    </>
  )
}
