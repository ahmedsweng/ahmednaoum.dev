import { Thread } from '@/features/thread'
import { SectionIndex } from './SectionIndex'
import { ContactSection } from './sections/ContactSection'
import { HeroSection } from './sections/HeroSection'
import { OffClockSection } from './sections/OffClockSection'
import { RouteSection } from './sections/RouteSection'
import { WorkSection } from './sections/WorkSection'
import { YearSection } from './sections/YearSection'

export function HomeScreen() {
  return (
    <>
      <SectionIndex />
      <Thread>
        <div className="mx-auto max-w-[72rem] pr-6 pl-8 md:px-16">
          <HeroSection />
          <WorkSection />
          <RouteSection />
          <YearSection />
          <OffClockSection />
          <ContactSection />
        </div>
      </Thread>
    </>
  )
}
