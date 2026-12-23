export type Line = { x: number; y: number; width: number; height: number }

/** Joins the boxes of a selection into one per line of text. */
export function mergeLines(boxes: Line[]): Line[] {
  const lines: Line[] = []
  for (const box of boxes) {
    const middle = box.y + box.height / 2
    const line = lines.find(
      (other) =>
        middle > other.y &&
        middle < other.y + other.height &&
        box.x <= other.x + other.width + box.height &&
        box.x + box.width >= other.x - box.height,
    )
    if (!line) {
      lines.push({ ...box })
      continue
    }
    const right = Math.max(line.x + line.width, box.x + box.width)
    const bottom = Math.max(line.y + line.height, box.y + box.height)
    line.x = Math.min(line.x, box.x)
    line.y = Math.min(line.y, box.y)
    line.width = right - line.x
    line.height = bottom - line.y
  }
  return lines
}

/** A quick pen stroke under a line of words, flicked up at the end. */
export function underline({ x, y, width, height }: Line): string {
  const base = y + height * 0.92
  const end = x + width
  return [
    `M${x - 2} ${base + 1}`,
    `Q${x + width * 0.25} ${base + 4} ${x + width * 0.5} ${base + 1}`,
    `Q${x + width * 0.75} ${base - 2} ${end} ${base + 1}`,
    `Q${end + 6} ${base + 1} ${end + 8} ${base - 5}`,
  ].join('')
}
