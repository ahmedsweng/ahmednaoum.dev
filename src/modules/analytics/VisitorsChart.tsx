'use client'

import { type KeyboardEvent, type PointerEvent, useState } from 'react'
import type { Day } from './types'

const WIDTH = 800
const HEIGHT = 200

const dayFormat = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
})
const shortDate = (date: string) => dayFormat.format(new Date(date))

/** One series, so no legend. Hover or arrow keys read a day; the table has every value. */
export function VisitorsChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null)
  const last = days.length - 1
  const max = Math.max(4, Math.ceil(Math.max(...days.map((day) => day.visitors)) / 4) * 4)
  const x = (index: number) => (last ? (index / last) * 100 : 50)
  const y = (value: number) => 100 - (value / max) * 100
  const line = days
    .map((day, i) => `${i ? 'L' : 'M'}${(x(i) / 100) * WIDTH} ${(y(day.visitors) / 100) * HEIGHT}`)
    .join('')
  const day = active === null ? undefined : days[active]

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const ratio = (event.clientX - box.left) / box.width
    setActive(Math.min(last, Math.max(0, Math.round(ratio * last))))
  }
  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
    if (!step) return
    event.preventDefault()
    setActive((current) => Math.min(last, Math.max(0, (current ?? last) + step)))
  }

  return (
    <figure>
      <div className="flex gap-3">
        <div
          aria-hidden="true"
          className="flex h-52 flex-col justify-between text-small text-muted tabular-nums"
        >
          <span>{max}</span>
          <span>{max / 2}</span>
          <span>0</span>
        </div>
        <div
          role="slider"
          tabIndex={0}
          aria-label="Daily visitors. Use the arrow keys to read each day."
          aria-valuemin={0}
          aria-valuemax={last}
          aria-valuenow={active ?? last}
          aria-valuetext={`${shortDate(days[active ?? last]?.date ?? '')}: ${days[active ?? last]?.visitors} visitors`}
          onPointerMove={onPointerMove}
          onPointerDown={onPointerMove}
          onPointerLeave={() => setActive(null)}
          onBlur={() => setActive(null)}
          onKeyDown={onKeyDown}
          className="relative h-52 flex-1 touch-pan-y"
        >
          <svg
            aria-hidden="true"
            viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
            preserveAspectRatio="none"
            className="absolute inset-0 size-full overflow-visible text-accent"
          >
            {[0, 0.5, 1].map((at) => (
              <line
                key={at}
                x1="0"
                x2={WIDTH}
                y1={at * HEIGHT}
                y2={at * HEIGHT}
                className="stroke-line"
                strokeDasharray="2 4"
                vectorEffect="non-scaling-stroke"
              />
            ))}
            <path
              d={`${line}L${WIDTH} ${HEIGHT}L0 ${HEIGHT}Z`}
              fill="currentColor"
              opacity="0.12"
            />
            <path
              d={line}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
          {day && active !== null && (
            <>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 w-px bg-muted"
                style={{ left: `${x(active)}%` }}
              />
              <span
                aria-hidden="true"
                className="absolute size-2.5 -translate-1/2 rounded-full bg-accent ring-2 ring-paper"
                style={{ left: `${x(active)}%`, top: `${y(day.visitors)}%` }}
              />
              <p
                className="pointer-events-none absolute top-0 whitespace-nowrap rounded-base border border-line bg-surface px-3 py-1 text-small"
                style={{ left: `${x(active)}%`, translate: `-${x(active)}%` }}
              >
                {shortDate(day.date)}: <strong>{day.visitors}</strong> visitors, {day.pageviews}{' '}
                views
              </p>
            </>
          )}
        </div>
      </div>
      <div aria-hidden="true" className="mt-2 flex justify-between pl-8 text-small text-muted">
        <span>{shortDate(days[0]?.date ?? '')}</span>
        <span>{shortDate(days[Math.floor(last / 2)]?.date ?? '')}</span>
        <span>{shortDate(days[last]?.date ?? '')}</span>
      </div>
      <details className="mt-4 text-small">
        <summary className="min-h-11 cursor-pointer py-3 text-muted">Show as a table</summary>
        <table className="w-full max-w-md text-left tabular-nums">
          <thead>
            <tr className="text-muted">
              <th className="py-1 font-medium">Day</th>
              <th className="font-medium">Visitors</th>
              <th className="font-medium">Page views</th>
            </tr>
          </thead>
          <tbody>
            {days.map((row) => (
              <tr key={row.date}>
                <td className="py-1">{shortDate(row.date)}</td>
                <td>{row.visitors}</td>
                <td>{row.pageviews}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  )
}
