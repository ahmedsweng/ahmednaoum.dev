export type Point = [x: number, y: number]
export type PenStroke = { points: Point[]; width: number; start: number; share: number }

export function toStroke([d, width, start, share]: [string, number, number, number]): PenStroke {
  const points = [...d.matchAll(/[ML](-?[\d.]+) (-?[\d.]+)/g)].map(
    ([, x, y]): Point => [Number(x), Number(y)],
  )
  return { points, width, start, share }
}

/** The part of a polyline between two fractions of its length. */
export function slice(points: Point[], from: number, to: number): Point[] {
  const lengths = points.slice(1).map(([x, y], index) => {
    const [px, py] = points[index] as Point
    return Math.hypot(x - px, y - py)
  })
  const total = lengths.reduce((sum, length) => sum + length, 0)
  const part: Point[] = []
  let walked = 0

  for (const [index, length] of lengths.entries()) {
    const [ax, ay] = points[index] as Point
    const [bx, by] = points[index + 1] as Point
    const enter = Math.max(from * total, walked)
    const leave = Math.min(to * total, walked + length)
    if (length > 0 && leave > enter) {
      const at = (distance: number): Point => {
        const t = (distance - walked) / length
        return [ax + (bx - ax) * t, ay + (by - ay) * t]
      }
      if (part.length === 0) part.push(at(enter))
      part.push(at(leave))
    }
    walked += length
  }
  return part
}
