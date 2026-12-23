import { curve, toWeeks, weekPoints } from './weeks'

it('groups days into Sunday-first weeks', () => {
  const weeks = toWeeks([
    { date: '2026-01-03', level: 2 },
    { date: '2026-01-04', level: 0 },
    { date: '2026-01-05', level: 4 },
  ])

  expect(weeks).toEqual([
    { start: '2025-12-28', activeDays: 1, intensity: 2 },
    { start: '2026-01-04', activeDays: 1, intensity: 4 },
  ])
})

it('puts the busiest week highest and a quiet one on the floor', () => {
  const points = weekPoints([
    { start: 'a', activeDays: 0, intensity: 0 },
    { start: 'b', activeDays: 5, intensity: 9 },
  ])

  expect(points).toEqual([
    [0, 186],
    [1000, 14],
  ])
  expect(curve(points)).toBe('M0 186C500 186 500 14 1000 14')
})
