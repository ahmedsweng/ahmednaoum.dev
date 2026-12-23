import { timeStrokes } from './LineDrawing'

it('draws strokes one after another within the given time', () => {
  const [first, second] = timeStrokes(
    [
      { d: 'M0 0L300 0', weight: 1 },
      { d: 'M0 0L80 0', weight: 1 },
    ],
    2,
  )

  expect(first?.delay).toBe(0)
  expect(second?.delay).toBeCloseTo(first?.duration ?? 0)
  expect((first?.duration ?? 0) + (second?.duration ?? 0)).toBeCloseTo(2)
  expect(first?.duration).toBeGreaterThan(second?.duration ?? 0)
})
