import {
  FacebookLogoIcon,
  GithubLogoIcon,
  GlobeIcon,
  GoogleLogoIcon,
  LinkedinLogoIcon,
  LinkIcon,
  XLogoIcon,
} from '@phosphor-icons/react/dist/ssr'
import type { Source } from './types'

const icons: Record<string, typeof GlobeIcon> = {
  Direct: LinkIcon,
  Google: GoogleLogoIcon,
  LinkedIn: LinkedinLogoIcon,
  GitHub: GithubLogoIcon,
  Facebook: FacebookLogoIcon,
  X: XLogoIcon,
}

export function SourceList({ sources }: { sources: Source[] }) {
  return (
    <ul className="flex flex-wrap justify-between gap-x-8 gap-y-3 ink-rule py-4 text-small">
      {sources.map(({ name, visitors }) => {
        const Icon = icons[name] ?? GlobeIcon
        return (
          <li key={name} className="flex items-center gap-2">
            <Icon aria-hidden className="size-4" />
            {name}
            <strong className="tabular-nums">{visitors}</strong>
          </li>
        )
      })}
    </ul>
  )
}
