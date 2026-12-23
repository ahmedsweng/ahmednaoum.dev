import { DrawOnView } from '@/components/ui/DrawOnView'
import { signature } from '@/components/ui/drawings'
import { site } from '@/lib/site'
import { SocialLinks } from './SocialLinks'

export function SiteFooter() {
  return (
    <footer className="mt-24 pb-10 sm:mt-36 [body:has([data-signed])_&]:mt-6 [body:has([data-signed])_&]:pb-4">
      <div className="mx-auto flex w-full max-w-[72rem] flex-col gap-8 px-6 sm:flex-row sm:items-end sm:justify-between md:px-16">
        {/* The home page ends on its own signature. */}
        <div className="[body:has([data-signed])_&]:hidden">
          <p className="text-small text-muted">Built by {site.name}</p>
          <DrawOnView
            {...signature}
            seconds={2.4}
            label={`${site.name}'s signature`}
            className="h-20 w-48 text-accent"
          />
        </div>
        <div className="sm:ml-auto sm:text-right">
          <SocialLinks />
          <a
            href={site.repository}
            target="_blank"
            rel="noreferrer"
            className="ink-under ink-under-on inline-flex min-h-11 items-center text-small text-muted hover:text-ink"
          >
            Source on GitHub
          </a>
        </div>
      </div>
    </footer>
  )
}
