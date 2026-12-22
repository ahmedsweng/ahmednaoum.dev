import Link from 'next/link'
import type { ComponentProps } from 'react'
import { externalProps } from '@/lib/site'

const variants = {
  solid: 'ink-button px-6 text-paper',
  quiet: 'ink-under ink-under-on text-ink',
  text: 'ink-under text-muted hover:text-ink',
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: keyof typeof variants }

export function ButtonLink({ variant = 'solid', className = '', href, ...props }: ButtonLinkProps) {
  return (
    <Link
      href={href}
      {...(typeof href === 'string' && externalProps(href))}
      className={`inline-flex min-h-11 items-center gap-2 text-small font-medium transition-colors ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
