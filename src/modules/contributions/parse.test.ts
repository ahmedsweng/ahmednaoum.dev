import { parseContributions } from './parse'

it('reads days in date order with their level and the yearly total', () => {
  const html = `<h2>1,204 contributions in the last year</h2>
    <td data-date="2026-01-02" data-level="3" class="day"></td>
    <td class="day" data-level="1" data-date="2026-01-01"></td>`

  expect(parseContributions(html)).toEqual({
    total: 1204,
    days: [
      { date: '2026-01-01', level: 1 },
      { date: '2026-01-02', level: 3 },
    ],
  })
})

it('returns nothing for unrelated markup', () => {
  expect(parseContributions('<p>nope</p>')).toEqual({ days: [], total: null })
})
