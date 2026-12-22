export type Point = [x: number, y: number]
export type Box = { x: number; y: number; width: number; height: number }
export type Fit = 'stretch' | 'contain'

/** Moves a path drawn in a `view`-sized space into `box`. Absolute M, L, C and Q commands only. */
export function placePath(d: string, view: Point, box: Box, fit: Fit): string {
  let scaleX = box.width / view[0]
  let scaleY = box.height / view[1]
  if (fit === 'contain') scaleX = scaleY = Math.min(scaleX, scaleY)
  const left = box.x + (box.width - view[0] * scaleX) / 2
  const top = box.y + (box.height - view[1] * scaleY) / 2
  const round = (value: number) => Math.round(value * 10) / 10

  return d.replace(
    /(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g,
    (_, x, y) => `${round(left + Number(x) * scaleX)} ${round(top + Number(y) * scaleY)}`,
  )
}

function points(d: string): Point[] {
  return [...d.matchAll(/(-?\d*\.?\d+)[ ,]+(-?\d*\.?\d+)/g)].map(([, x, y]) => [
    Number(x),
    Number(y),
  ])
}

/** A soft curve that leaves `from` downwards and reaches `to` from above. */
function connect(from: Point, to: Point): string {
  const pull = Math.max(40, Math.abs(to[1] - from[1]) * 0.55)
  return `C${from[0]} ${from[1] + pull} ${to[0]} ${to[1] - pull} ${to[0]} ${to[1]}`
}

/** A smooth curve through every point, leaving along `lead` and arriving from above. */
function through(points: Point[], lead: Point): string {
  const [first = [0, 0]] = points
  const last = points.at(-1) ?? first
  const all: Point[] = [
    [first[0] - lead[0] * 60, first[1] - lead[1] * 60],
    ...points,
    [last[0], last[1] + 60],
  ]
  const round = (value: number) => Math.round(value * 10) / 10
  let d = ''
  for (let i = 1; i < all.length - 2; i++) {
    const [a, b, c, e] = all.slice(i - 1, i + 3) as [Point, Point, Point, Point]
    const one = [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6]
    const two = [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]
    d += `C${[...one, ...two, ...c].map(round).join(' ')}`
  }
  return d
}

/** The way a hand gets from `from` to `to`: it sways, and ties one small loop on the way. */
function scrawl(from: Point, to: Point, heading: Point): string {
  const reach = Math.hypot(to[0] - from[0], to[1] - from[1])
  const pull = reach * 0.35
  const base: Point[] = [
    from,
    [from[0] + heading[0] * pull, from[1] + heading[1] * pull],
    [to[0], to[1] - pull],
    to,
  ]
  const sway = Math.min(22, reach / 24)
  /** A point `t` of the way along, pushed `side` off the line and `along` it. */
  const near = (t: number, side: number, along = 0): Point => {
    const here = bezier(base, t)
    const ahead = bezier(base, Math.min(1, t + 0.01))
    const behind = bezier(base, Math.max(0, t - 0.01))
    const long = Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]) || 1
    const [dx, dy] = [(ahead[0] - behind[0]) / long, (ahead[1] - behind[1]) / long]
    return [here[0] - dy * side + dx * along, here[1] + dx * side + dy * along]
  }
  const loop = sway * 1.6
  return through(
    [
      from,
      near(0.16, sway),
      near(0.32, -sway * 0.7),
      near(0.48, 0, 8),
      near(0.5, loop * 0.8, loop * 0.7),
      near(0.5, loop * 1.5, -4),
      near(0.5, loop * 0.8, -loop * 0.8),
      near(0.52, 0, 2),
      near(0.68, -sway),
      near(0.84, sway * 0.6),
      to,
    ],
    heading,
  )
}

/** A run down the margin that wavers like a ruled line drawn without a ruler. */
function freehand(x: number, from: number, to: number): string {
  const steps = Math.max(1, Math.round((to - from) / 90))
  const each = (to - from) / steps
  return Array.from({ length: steps }, (_, step) => {
    const top = from + each * step
    const lean = step % 2 ? -5 : 5
    return `C${x + lean} ${top + each / 3} ${x + lean} ${top + (each * 2) / 3} ${x} ${top + each}`
  }).join('')
}

/** Narrow screens: travel down a rail beside the text instead of across it. */
function viaRail(from: Point, to: Point, rail: number): string {
  if (to[1] - from[1] < 150) return connect(from, to)
  const start: Point = [rail, from[1] + 32]
  const end: Point = [rail, to[1] - 32]
  return `${connect(from, start)}L${end[0]} ${end[1]}C${rail} ${to[1]} ${rail} ${to[1]} ${to[0]} ${to[1]}`
}

/** A placed drawing. `direct` ones join straight to the piece before, even on narrow screens. */
export type Piece = { d: string; direct?: boolean; color?: string }

/** One pen-down run of the line. Without a colour it takes the thread's own ink. */
export type Stroke = { d: string; color?: string }

/**
 * Joins an origin and a list of placed pieces into the strokes of one line. `heading` is the
 * direction the line is already travelling at the origin, so it can carry on without a kink.
 */
export function joinThread(
  origin: Point,
  pieces: Piece[],
  rail?: number,
  heading?: Point,
): Stroke[] {
  const strokes: Stroke[] = []
  // Dashes restart at every pen lift, so each lifted stroke is kept apart.
  const lift = (d: string, color?: string) => {
    for (const part of d.split(/(?=M)/)) strokes.push({ d: part, color })
  }
  let at = origin
  let d = `M${origin[0]} ${origin[1]}`

  for (const [index, { d: piece, direct, color }] of pieces.entries()) {
    const all = points(piece)
    const first = all[0]
    const last = all.at(-1)
    if (!first || !last) continue
    let join = rail === undefined || direct ? connect(at, first) : viaRail(at, first, rail)
    if (index === 0 && heading) {
      // Narrow screens have no room to wander: leave the shoulder and take the margin.
      join =
        rail === undefined
          ? scrawl(at, first, heading)
          : `C${at[0] + heading[0] * 40} ${at[1] + heading[1] * 40} ${rail} ${at[1] + 40} ${rail} ${at[1] + 110}${freehand(rail, at[1] + 110, first[1] - 48)}C${rail} ${first[1]} ${rail} ${first[1]} ${first[0]} ${first[1]}`
    }
    const body = piece.replace(/^M[^A-Z]*/, '')
    if (color) {
      // The pen lifts on both sides, so the drawing takes its own ink.
      lift(d + join)
      lift(`M${first[0]} ${first[1]}${body}`, color)
      d = `M${last[0]} ${last[1]}`
    } else {
      d += join + body
    }
    at = last
  }
  lift(d)
  return strokes
}

export type Sample = [lowestY: number, length: number, x: number, y: number]

/** A point on the Bézier curve with these control points, at `t` from 0 to 1. */
function bezier(controls: Point[], t: number): Point {
  let level = controls
  while (level.length > 1) {
    level = level.slice(1).map((to, index) => {
      const from = level[index] as Point
      return [from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t]
    })
  }
  return level[0] as Point
}

/**
 * Walks the path once, noting how far down it has reached at each length. Asking the
 * browser with `getPointAtLength` re-reads the whole path per call and freezes the page.
 */
export function samplePath(d: string, steps = 8): Sample[] {
  const samples: Sample[] = []
  let at: Point = [0, 0]
  let length = 0
  let lowest = 0

  for (const [, command, rest = ''] of d.matchAll(/([MLCQ])([^MLCQ]*)/g)) {
    const next = points(rest)
    const end = next.at(-1)
    if (!end) continue
    if (command === 'M') {
      at = end
      continue
    }
    const controls = [at, ...next]
    for (let step = 1; step <= steps; step++) {
      const point = bezier(controls, step / steps)
      length += Math.hypot(point[0] - at[0], point[1] - at[1])
      lowest = Math.max(lowest, point[1])
      samples.push([lowest, length, ...point])
      at = point
    }
  }
  return samples
}
