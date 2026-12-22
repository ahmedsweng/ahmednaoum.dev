import { mergeLines } from './marker'

it('makes one box for each line, however many pieces the text came in', () => {
  const lines = mergeLines([
    { x: 0, y: 0, width: 50, height: 20 },
    { x: 50, y: 1, width: 40, height: 18 },
    { x: 0, y: 30, width: 30, height: 20 },
  ])

  expect(lines).toEqual([
    { x: 0, y: 0, width: 90, height: 20 },
    { x: 0, y: 30, width: 30, height: 20 },
  ])
})
