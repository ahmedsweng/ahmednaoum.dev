'use client'

import { ArrowRightIcon } from '@phosphor-icons/react'
import { useState } from 'react'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { Reveal } from '@/features/motion'
import { ProjectCover } from './ProjectCover'

export type ProjectSummary = {
  slug: string
  title: string
  description: string
  year: number
  color?: string
  cover?: string
}

export function ProjectList({ items }: { items: ProjectSummary[] }) {
  const [year, setYear] = useState<number | null>(null)
  const years = [...new Set(items.map((item) => item.year))].sort((a, b) => a - b)
  const visible = items.filter((item) => year === null || item.year === year)

  return (
    <>
      <fieldset className="flex flex-wrap gap-1 py-2">
        <legend className="sr-only">Filter projects by year</legend>
        {[null, ...years].map((option) => (
          <button
            key={option ?? 'all'}
            type="button"
            aria-pressed={year === option}
            onClick={() => setYear(option)}
            className="ink-loop min-h-11 cursor-pointer px-5 text-small text-muted hover:text-ink aria-pressed:text-ink"
          >
            {option ?? 'All'}
          </button>
        ))}
      </fieldset>
      <ul>
        {visible.map((item) => (
          <li key={item.slug} className="ink-rule py-10">
            <Reveal className="space-y-4">
              <h2 className="item-title">{item.title}</h2>
              <p className="max-w-lg text-muted">{item.description}</p>
              <ProjectCover
                slug={item.slug}
                title={item.title}
                color={item.color}
                cover={item.cover}
              />
              <ButtonLink href={`/projects/${item.slug}`} aria-label={`View ${item.title}`}>
                View project <ArrowRightIcon aria-hidden />
              </ButtonLink>
            </Reveal>
          </li>
        ))}
      </ul>
    </>
  )
}
