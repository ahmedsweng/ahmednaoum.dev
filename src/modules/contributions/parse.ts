export type Day = { date: string; level: number }

/** Reads the day cells from GitHub's public contribution calendar markup. */
export function parseContributions(html: string): { days: Day[]; total: number | null } {
  const days = [...html.matchAll(/<td[^>]*\bdata-date="[^"]+"[^>]*>/g)]
    .map(([cell]) => ({
      date: cell.match(/data-date="(\d{4}-\d{2}-\d{2})"/)?.[1] ?? '',
      level: Number(cell.match(/data-level="([0-4])"/)?.[1] ?? 0),
    }))
    .filter((day) => day.date !== '')
    .sort((a, b) => a.date.localeCompare(b.date))

  const total = html.match(/([\d,]+)\s+contributions?\s+in/)?.[1]
  return { days, total: total ? Number(total.replaceAll(',', '')) : null }
}
