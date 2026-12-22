import { ButtonLink } from '@/components/ui/ButtonLink'
import { Marked } from '@/features/ink-effects'
import { site } from '@/lib/site'
import { FaceDrawing } from '@/modules/profile'
import { DepthLine } from './DepthLine'

export function HeroSection() {
  return (
    <section
      id="hello"
      aria-labelledby="hero-title"
      className="hero-fit -mt-10 grid items-center gap-3 md:mt-0 md:gap-10 md:pt-10 md:min-h-[38rem] md:grid-cols-[1.1fr_1fr]"
    >
      <div data-stagger className="hero-words flex flex-col gap-4 md:gap-6">
        <h1 id="hero-title" className="page-title">
          Hi,
          <br />
          I&rsquo;m <em className="text-accent">Ahmed.</em>
        </h1>
        <p className="max-w-sm text-lead text-muted">
          <strong className="block font-display text-title font-normal text-ink">
            {site.role}
          </strong>
          I build web products, and I&rsquo;m heading into <Marked>database internals</Marked>.
        </p>
        <DepthLine />
        <div className="flex flex-wrap items-center gap-6">
          <ButtonLink href={site.resume} target="_blank" rel="noreferrer" prefetch={false}>
            Read my CV
          </ButtonLink>
          <ButtonLink href="#contact" variant="text">
            Write to me
          </ButtonLink>
        </div>
      </div>
      {/* On a phone the drawing takes whatever height the words leave. */}
      <div className="hero-portrait order-first w-full md:order-none md:max-w-md md:justify-self-end">
        {/* The thread starts where the drawing's left shoulder ends. */}
        <div
          data-intro-target
          data-thread="origin"
          data-at="0.002 0.854"
          data-toward="-0.54 0.84"
          className="hero-drawing w-full"
        >
          <FaceDrawing />
        </div>
      </div>
    </section>
  )
}
