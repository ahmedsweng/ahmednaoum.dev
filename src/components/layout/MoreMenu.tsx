import { ArrowUpRightIcon, ChartLineIcon, GithubLogoIcon } from '@phosphor-icons/react'
import Link from 'next/link'
import { loop, signature } from '@/components/ui/drawings'
import { LineDrawing } from '@/components/ui/LineDrawing'
import { ThemeSwitch } from '@/features/theme'
import { externalProps, site, workshopLinks } from '@/lib/site'

const cards = [
  {
    href: workshopLinks.designSystem,
    title: 'Design system',
    text: 'Colours, type and buttons.',
    drawing: signature,
  },
  { href: workshopLinks.agentSkills, title: 'Agent skills', text: 'Coming soon.', drawing: loop },
]

const links = [
  {
    href: workshopLinks.analytics,
    title: 'Analytics',
    text: 'Who visited, and from where.',
    Icon: ChartLineIcon,
  },
  { href: site.repository, title: 'Source', text: 'This site on GitHub.', Icon: GithubLogoIcon },
]

export function MoreMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-title">Workshop</p>
        <ThemeSwitch />
      </div>
      <ul className="grid grid-cols-2 gap-3">
        {cards.map(({ href, title, text, drawing }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              className="group flex h-full flex-col gap-3 rounded-[1rem] bg-ink/5 p-4 transition-colors hover:bg-ink/10"
            >
              <LineDrawing
                {...drawing}
                seconds={1.2}
                state="play"
                className="h-20 w-full text-accent transition-transform duration-500 group-hover:scale-105"
              />
              <span>
                <span className="block font-display text-lead">{title}</span>
                <span className="block text-small text-muted">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="ink-rule grid pt-2 sm:grid-cols-2 sm:gap-x-3">
        {links.map(({ href, title, text, Icon }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              {...externalProps(href)}
              className="group flex min-h-14 items-center gap-3 rounded-[1rem] px-3 transition-colors hover:bg-ink/5"
            >
              <Icon aria-hidden className="size-5 shrink-0 text-accent" />
              <span className="flex flex-1 flex-col text-small">
                <span className="font-medium">{title}</span>
                <span className="text-muted">{text}</span>
              </span>
              <ArrowUpRightIcon
                aria-hidden
                className="size-4 shrink-0 text-muted opacity-0 transition-opacity group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
