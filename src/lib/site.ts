const github = 'ahmedsweng'

export const site = {
  name: 'Ahmed Naoum',
  role: 'Product Engineer',
  url: 'https://ahmednaoum.vercel.app',
  description:
    'Ahmed Naoum is a product engineer who builds web products with React, Next.js and TypeScript, and is moving into database internals.',
  email: 'raoufnaoum15@gmail.com',
  resume: '/ahmed-naoum-cv.pdf',
  github,
  repository: `https://github.com/${github}/ahmednaoum.dev`,
  xHandle: '@AhmedNaoum15',
} as const

export const socials = {
  whatsapp: 'https://wa.me/213540471332',
  email: `mailto:${site.email}`,
  github: `https://github.com/${github}`,
  linkedin: 'https://www.linkedin.com/in/ahmedsweng/',
  x: `https://x.com/${site.xHandle.slice(1)}`,
} as const

/** Pages reached from the More menu. */
export const workshopLinks = {
  designSystem: '/design-system',
  agentSkills: '/agent-skills',
  analytics: '/analytics',
} as const

/** What a link off the site needs; nothing for one that stays. */
export function externalProps(href: string) {
  return href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {}
}

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/blog', label: 'Blog' },
  { href: '/resume', label: 'Resume' },
] as const
