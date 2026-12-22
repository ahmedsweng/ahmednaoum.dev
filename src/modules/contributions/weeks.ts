import type { Day } from './parse'

export type Week = { start: string; activeDays: number; intensity: number }

/** Sunday-first weeks, as GitHub lays them out. */
export function toWeeks(days: Day[]): Week[] {
  const weeks = new Map<string, Week>()
  for (const day of days) {
    const date = new Date(`${day.date}T00:00:00Z`)
    date.setUTCDate(date.getUTCDate() - date.getUTCDay())
    const start = date.toISOString().slice(0, 10)
    const week = weeks.get(start) ?? { start, activeDays: 0, intensity: 0 }
    week.activeDays += day.level > 0 ? 1 : 0
    week.intensity += day.level
    weeks.set(start, week)
  }
  return [...weeks.values()]
}

export const CHART = { width: 1000, height: 200, floor: 186, ceiling: 14 }

/** Where each week sits in the chart, as `[x, y]` in chart units. */
export function weekPoints(weeks: Week[]): [number, number][] {
  const peak = Math.max(1, ...weeks.map((week) => week.intensity))
  const step = CHART.width / Math.max(1, weeks.length - 1)
  return weeks.map((week, index) => [
    Math.round(index * step),
    Math.round(CHART.floor - (week.intensity / peak) * (CHART.floor - CHART.ceiling)),
  ])
}

/** A smooth line through the points that never overshoots a week's real value. */
export function curve(points: [number, number][]): string {
  return points.reduce((d, [x, y], index) => {
    const previous = points[index - 1]
    if (!previous) return `M${x} ${y}`
    const middle = Math.round((previous[0] + x) / 2)
    return `${d}C${middle} ${previous[1]} ${middle} ${y} ${x} ${y}`
  }, '')
}
