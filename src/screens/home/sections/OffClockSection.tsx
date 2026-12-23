import { ThreadShape } from '@/features/thread'
import { barbell, water } from '../drawings'

export function OffClockSection() {
  return (
    <section
      id="off"
      aria-labelledby="off-title"
      className="grid items-center gap-10 pt-32 md:grid-cols-2 md:gap-20"
    >
      <div className="space-y-4">
        <h2 id="off-title" className="section-title">
          Off the clock
        </h2>
        <p className="max-w-xs text-muted">
          I swim and I go to the gym. It is where I stop thinking about code, mostly.
        </p>
      </div>
      <div className="space-y-14">
        <ThreadShape drawing={water} className="aspect-[1000/420] w-full" />
        <ThreadShape drawing={barbell} className="aspect-[1000/420] w-full" />
      </div>
    </section>
  )
}
