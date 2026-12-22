import { joinThread, type Point, placePath, samplePath } from './path'

const line = (origin: Point, pieces: string[], rail?: number, heading?: Point) =>
  joinThread(
    origin,
    pieces.map((d) => ({ d })),
    rail,
    heading,
  )
    .map((stroke) => stroke.d)
    .join('')

const box = { x: 100, y: 50, width: 200, height: 100 }

it('stretches a path to fill its box', () => {
  expect(placePath('M0 0L10 10', [10, 10], box, 'stretch')).toBe('M100 50L300 150')
})

it('keeps proportions and centres when containing', () => {
  expect(placePath('M0 0L10 10', [10, 10], box, 'contain')).toBe('M150 50L250 150')
})

it('joins pieces into a single stroke', () => {
  const d = line([0, 0], ['M0 100L50 100', 'M50 200L60 210'])

  expect(d.match(/M/g)).toHaveLength(1)
  expect(d.endsWith('50 200L60 210')).toBe(true)
})

it('runs down the rail on narrow screens', () => {
  expect(line([200, 0], ['M100 500L120 500'], 12)).toContain('L12 468')
})

it('measures how long the line is and how far down it reaches', () => {
  const samples = samplePath('M0 0L0 100C0 100 0 40 0 40', 4)

  expect(samples[3]).toEqual([100, 100, 0, 100])
  expect(samples.at(-1)?.[0]).toBe(100)
  expect(samples.at(-1)?.[1]).toBeCloseTo(160)
})

it('carries on in the direction it was already heading', () => {
  const d = line([100, 100], ['M100 500L110 500'], 12, [-1, 1])
  const [x = 0, y = 0] =
    d
      .match(/C(\S+) (\S+)/)
      ?.slice(1)
      .map(Number) ?? []

  expect(x).toBeLessThan(100)
  expect(y).toBeGreaterThan(100)
})

it('joins direct pieces without detouring to the rail', () => {
  const d = joinThread([50, 0], [{ d: 'M50 500L50 520', direct: true }], 12)
    .map((stroke) => stroke.d)
    .join('')

  expect(d).not.toContain('L12 ')
})

it('gives a drawing that wants its own ink a stroke of its own', () => {
  const piece = { d: 'M10 100C10 120 10 180 10 200', direct: true, color: 'red' }
  const strokes = joinThread([0, 0], [piece])

  expect(strokes[1]).toEqual({ d: 'M10 100C10 120 10 180 10 200', color: 'red' })
  expect(strokes).toHaveLength(3)
})
