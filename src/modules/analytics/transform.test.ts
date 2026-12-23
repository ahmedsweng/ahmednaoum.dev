import { toCountries, toDays, toSources } from './transform'

const row = (visitors: number) => ({ visitors, pageviews: visitors })

it('names well-known sources only, so private hostnames stay private', () => {
  expect(
    toSources([
      { ...row(5), referrerHostname: '' },
      { ...row(2), referrerHostname: 'www.google.dz' },
      { ...row(9), referrerHostname: 'internal.company.example' },
      { ...row(1), referrerHostname: 'notgithub.com' },
    ]),
  ).toEqual([
    { name: 'Direct', visitors: 5 },
    { name: 'Google', visitors: 2 },
    { name: 'Other', visitors: 10 },
  ])
})

it('names countries and works out their share', () => {
  expect(
    toCountries(
      [
        { ...row(1), country: 'DZ' },
        { ...row(3), country: 'Others' },
      ],
      4,
    ),
  ).toEqual([{ code: 'DZ', name: 'Algeria', visitors: 1, share: 0.25 }])
})

it('fills the days with no traffic', () => {
  const days = toDays(
    [{ ...row(3), timestamp: '2026-01-02T00:00:00.000Z' }],
    new Date('2026-01-01T00:00:00Z'),
    3,
  )
  expect(days.map((day) => day.visitors)).toEqual([0, 3, 0])
})
