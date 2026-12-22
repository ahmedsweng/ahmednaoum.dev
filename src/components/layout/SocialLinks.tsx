import {
  EnvelopeSimpleIcon,
  GithubLogoIcon,
  LinkedinLogoIcon,
  WhatsappLogoIcon,
  XLogoIcon,
} from '@phosphor-icons/react/dist/ssr'
import { externalProps, socials } from '@/lib/site'

const links = [
  { label: 'GitHub', href: socials.github, Icon: GithubLogoIcon },
  { label: 'LinkedIn', href: socials.linkedin, Icon: LinkedinLogoIcon },
  { label: 'X', href: socials.x, Icon: XLogoIcon },
  { label: 'WhatsApp', href: socials.whatsapp, Icon: WhatsappLogoIcon },
  { label: 'Email', href: socials.email, Icon: EnvelopeSimpleIcon },
]

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap">
      {links.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            {...externalProps(href)}
            className="ink-loop grid size-11 place-items-center text-muted hover:text-ink"
          >
            <Icon aria-hidden className="size-5" />
          </a>
        </li>
      ))}
    </ul>
  )
}
