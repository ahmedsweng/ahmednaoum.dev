// Moodjourni's logo: a cloud of pixels, coloured column by column from calm to heavy.
const rows = ['...###....', '..#####.##', '.#########', '##########', '##########', '.#########']
const [green, soft, yellow, orange, red] = ['#72ee9a', '#a1d9af', '#f7cf74', '#ec9d69', '#ed6767']
const columns = [green, green, soft, soft, yellow, yellow, orange, orange, red, red]

/** In a 1000 by 1000 space, the same one the cloud around it is drawn in. */
const moodCloud = rows.flatMap((row, y) =>
  [...row].flatMap((mark, x) => {
    const fill = columns[x]
    return mark === '#' && fill ? [{ x: 57 + 90 * x, y: 237 + 90 * y, size: 70, fill }] : []
  }),
)

const MARGIN = 25
const left = Math.min(...moodCloud.map(({ x }) => x)) - MARGIN
const top = Math.min(...moodCloud.map(({ y }) => y)) - MARGIN
const right = Math.max(...moodCloud.map(({ x, size }) => x + size)) + MARGIN
const bottom = Math.max(...moodCloud.map(({ y, size }) => y + size)) + MARGIN

/** A viewBox that fits the logo alone. */
export const cloudViewBox = `${left} ${top} ${right - left} ${bottom - top}`

export type Pixel = (typeof moodCloud)[number]

/** Projects that are recognised by their own pixels as well as by a line. */
export const projectPixels: Partial<Record<string, Pixel[]>> = { moodjourney: moodCloud }
