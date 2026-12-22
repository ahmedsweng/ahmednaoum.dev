import { ButtonLink } from '@/components/ui/ButtonLink'
import { signature } from '@/components/ui/drawings'
import { type Drawing, ThreadShape, ThreadVia } from '@/features/thread'
import { socials } from '@/lib/site'

const [, , width = 330, height = 135] = signature.viewBox.split(' ').map(Number)
const autograph: Drawing = {
  d: signature.strokes.map((stroke) => stroke.d).join(''),
  view: [width, height],
}

export function ContactSection() {
  return (
    <section
      id="contact"
      data-signed
      aria-labelledby="contact-title"
      className="mt-32 pt-4 text-center"
    >
      <ThreadVia side="right" />
      <h2 id="contact-title" className="page-title mx-auto max-w-3xl">
        Have something to build?
      </h2>
      <p className="mx-auto mt-6 max-w-sm text-lead text-muted">
        Send me a message and tell me about it.
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3">
        <ButtonLink href={socials.whatsapp}>Message on WhatsApp</ButtonLink>
        <ButtonLink href={socials.email} variant="quiet">
          Email me
        </ButtonLink>
        <ButtonLink href={socials.linkedin} variant="quiet">
          LinkedIn
        </ButtonLink>
      </div>
      <ThreadVia side="right" />
      <ThreadShape drawing={autograph} className="mx-auto mt-8 h-28 w-full max-w-md sm:h-36" />
      <p className="sr-only">Signed, Ahmed.</p>
    </section>
  )
}
