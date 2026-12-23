import Link from 'next/link'
import { stack } from '@/modules/profile'

/** What I work with, as one line going down the stack: inked so far, dashed where I'm heading. */
export function DepthLine() {
  return (
    <Link href="/resume#stack" className="block max-w-md">
      <ol className="depth-line grid grid-cols-[repeat(4,auto)] gap-x-1 text-small">
        {stack.map((layer) => (
          <li key={layer.title}>
            <span className="block font-medium text-ink">{layer.title}</span>
            <span className="block text-muted">{layer.headline}</span>
          </li>
        ))}
        <li className="text-accent">
          <span className="block font-medium">Internals</span>
          <span className="block italic">next</span>
        </li>
      </ol>
    </Link>
  )
}
