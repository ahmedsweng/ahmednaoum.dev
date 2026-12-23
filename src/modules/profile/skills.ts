export type SkillLayer = {
  title: string
  skills: string[]
  /** The one or two names that stand for the layer. */
  headline?: string
}

/** Top of the stack first: each layer sits on the one below it. */
export const stack: SkillLayer[] = [
  {
    title: 'Interface',
    headline: 'React, Next.js',
    skills: [
      'React',
      'Next.js (App Router)',
      'React Native',
      'Tailwind CSS',
      'Radix UI',
      'Storybook',
      'TanStack Query',
    ],
  },
  {
    title: 'Server',
    headline: 'Node.js',
    skills: ['Node.js', 'Express', 'Microservices', 'REST APIs', 'Zod', 'Stripe', 'Web Push'],
  },
  {
    title: 'Data',
    headline: 'PostgreSQL',
    skills: ['SQL', 'Data modelling', 'PostgreSQL', 'CockroachDB', 'SQLite', 'Prisma', 'Supabase'],
  },
]

/** Not reached yet, and shown that way. */
export const heading = 'Database internals'

export const acrossTheStack: SkillLayer[] = [
  { title: 'Languages', skills: ['TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'] },
  {
    title: 'Delivery',
    skills: ['Turborepo', 'pnpm', 'GitHub Actions', 'Vitest', 'Playwright', 'Sentry', 'PostHog'],
  },
  {
    title: 'Security',
    skills: [
      'Sessions and tokens in SSR',
      'CSP and XSS',
      'Role-based access',
      'Supply-chain review',
      'OWASP ASVS',
    ],
  },
]
