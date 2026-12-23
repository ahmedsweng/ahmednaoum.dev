'use client'

import { useState } from 'react'
import { ThreadShape } from '@/features/thread'
import { CHART, curve, type Week, weekPoints } from './weeks'

const utc = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en', { ...options, timeZone: 'UTC' })
const dayAndMonth = utc({ day: 'numeric', month: 'long' })
const shortMonth = utc({ month: 'short' })

const describe = (week: Week) =>
  `Week of ${dayAndMonth.format(new Date(week.start))}: ${week.activeDays} active ${week.activeDays === 1 ? 'day' : 'days'}`

/** The thread itself is the chart: each week lifts it by how busy that week was. */
export function YearLine({ weeks }: { weeks: Week[] }) {
  const [picked, setPicked] = useState<number | null>(null)
  const points = weekPoints(weeks)
  const week = picked === null ? undefined : weeks[picked]
  const point = picked === null ? undefined : points[picked]
  // The first week of each new month, and where it sits.
  const months = weeks.flatMap(({ start }, index) =>
    index > 0 && weeks[index - 1]?.start.slice(0, 7) !== start.slice(0, 7)
      ? [{ start, index }]
      : [],
  )

  return (
    <div>
      <div className="relative h-40 sm:h-52">
        <ThreadShape
          drawing={{ d: curve(points), view: [CHART.width, CHART.height] }}
          fit="stretch"
          className="size-full border-b border-line"
        />
        {point && (
          <span
            aria-hidden="true"
            className="absolute size-3 -translate-1/2 rounded-full bg-ink"
            style={{
              left: `${(point[0] / CHART.width) * 100}%`,
              top: `${(point[1] / CHART.height) * 100}%`,
            }}
          />
        )}
        <input
          type="range"
          aria-label="Activity by week"
          aria-valuetext={describe(week ?? (weeks.at(-1) as Week))}
          min={0}
          max={weeks.length - 1}
          value={picked ?? weeks.length - 1}
          onChange={(event) => setPicked(Number(event.target.value))}
          onPointerMove={(event) => {
            const box = event.currentTarget.getBoundingClientRect()
            const share = Math.min(1, Math.max(0, (event.clientX - box.x) / box.width))
            setPicked(Math.round(share * (weeks.length - 1)))
          }}
          onPointerLeave={() => setPicked(null)}
          className="absolute inset-0 size-full cursor-crosshair opacity-0 focus-visible:opacity-20"
        />
      </div>
      <div aria-hidden="true" className="relative h-6 text-small text-muted">
        {months.map((item, index) => (
          <span
            key={item.start}
            className={`absolute top-1 ${index % 2 ? 'max-sm:hidden' : ''}`}
            style={{ left: `${(item.index / weeks.length) * 100}%` }}
          >
            {shortMonth.format(new Date(item.start))}
          </span>
        ))}
      </div>
      <p className="mt-2 min-h-6 text-small text-ink">
        {week ? describe(week) : 'Move along the line to read a week.'}
      </p>
    </div>
  )
}
