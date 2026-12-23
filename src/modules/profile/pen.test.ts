import { slice, toStroke } from './pen'

it('reads a pen path into points', () => {
  expect(toStroke(['M0 0L10 0L10 10', 8, 0, 1]).points).toEqual([
    [0, 0],
    [10, 0],
    [10, 10],
  ])
})

it('cuts out just the newly drawn part, keeping its corners', () => {
  const corner = toStroke(['M0 0L10 0L10 10', 8, 0, 1]).points

  expect(slice(corner, 0.25, 0.75)).toEqual([
    [5, 0],
    [10, 0],
    [10, 5],
  ])
  expect(slice(corner, 1, 1)).toEqual([])
})
