import Image from 'next/image'
import { projectDrawings } from './drawings'
import { pen } from './pen'

type ProjectCoverProps = {
  slug: string
  title: string
  color?: string
  cover?: string
  priority?: boolean
}

/** The screenshot held up over a blur of itself, tinted with the project’s own ink. */
export function ProjectCover({ slug, title, color, cover, priority }: ProjectCoverProps) {
  const drawing = projectDrawings[slug]

  return (
    <div className="group relative isolate aspect-[16/10] overflow-hidden rounded-[1.25rem] bg-ink/5">
      {cover && (
        <Image
          src={cover}
          alt=""
          fill
          sizes="200px"
          className="-z-10 scale-150 object-cover opacity-60 blur-3xl saturate-150"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-35"
        style={{ background: `linear-gradient(150deg, ${pen(color)}, transparent 75%)` }}
      />
      {cover ? (
        <div className="absolute inset-x-[8%] top-[11%] -rotate-1 transition-[translate,rotate] duration-500 ease-out group-hover:-translate-y-3 group-hover:rotate-0">
          <Image
            src={cover}
            alt={`Screenshot of ${title}`}
            width={1280}
            height={800}
            sizes="(min-width: 768px) 700px, 90vw"
            priority={priority}
            className="w-full rounded-[0.75rem] shadow-2xl"
          />
          <span className="ink-frame pointer-events-none absolute -inset-1.5" />
        </div>
      ) : (
        drawing && (
          <svg
            viewBox={`0 0 ${drawing.view.join(' ')}`}
            aria-hidden="true"
            className="absolute inset-[12%] size-[76%] fill-none"
          >
            <path
              d={drawing.d}
              stroke={pen(color)}
              vectorEffect="non-scaling-stroke"
              strokeWidth={2.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )
      )}
    </div>
  )
}
