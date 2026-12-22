export type Role = {
  /** First month, as YYYY-MM. Decides the order. */
  start: string
  title: string
  company: string
  /** Where a reader can check the company exists and what it sells. */
  url?: string
  period: string
  summary: string
  /** The long version, for the resume. */
  highlights: string[]
}

const history: Role[] = [
  {
    start: '2024-08',
    title: 'Frontend Engineer',
    company: 'Ascend (Fly Flat)',
    url: 'https://www.joinascend.com',
    period: 'Aug 2024 - Present',
    summary:
      'First web engineer. Set up the monorepo behind seven apps, the shared design system, the customer app and the concierge team’s tools.',
    highlights: [
      'Set up the pnpm and Turborepo monorepo behind seven apps, and own the customer and concierge products in it.',
      'Shipped a customer flight-deals site from scratch in one month, with search, inventory and Stripe pre-authorization, then moved the WordPress marketing site into the monorepo.',
      'Replaced magic-link sign-in with one-time codes within 24 hours when email scanners were expiring the single-use links.',
      'Built the customer app as an installable PWA with web push and a travel-recap PDF.',
      'Built concierge operations tools: trips, invoices with PDF preview, payment authorization, flight status and role-based access.',
      'Built the shared design system with Storybook, plus lint rules, validated environment variables and Turborepo CI.',
    ],
  },
  {
    start: '2024-08',
    title: 'Backend Developer',
    company: 'Unifi Solutions',
    period: 'Aug - Oct 2024',
    summary: 'Backend work for IoT, in Node.js and Express, inside a microservices architecture.',
    highlights: [
      'Built backend services for an IoT product with Node.js and Express.',
      'Worked within a microservices architecture, remotely with a team in Montreal.',
    ],
  },
  {
    start: '2024-01',
    title: 'Full Stack Developer',
    company: 'Freelance',
    period: 'Jan - Jun 2024',
    summary:
      'Two production Next.js systems: scheduling with analytics for a radiology clinic, and enrollment and attendance for a kindergarten.',
    highlights: [
      'Clinic scheduling with admin analytics, on Prisma and CockroachDB.',
      'Kindergarten enrollment and attendance, on PostgreSQL.',
    ],
  },
  {
    start: '2023-10',
    title: 'Full Stack Engineer',
    company: 'OMED',
    period: 'Oct 2023 - Jun 2024',
    summary:
      'Owned three products across web and mobile: donation payments, an offline React Native classroom app and a car dealership site.',
    highlights: [
      'Designed the data models and APIs for three products across web and mobile.',
      'Built the payment side of a donation platform: charge flow, transaction records and handling of failed payments.',
      'Built a React Native classroom app in TypeScript that works offline on SQLite.',
    ],
  },
]

/** Newest first, however they are listed above. */
export const roles = [...history].sort((a, b) => b.start.localeCompare(a.start))
