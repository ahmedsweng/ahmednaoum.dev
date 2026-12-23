import type { MetadataRoute } from 'next'
import { navLinks, site, workshopLinks } from '@/lib/site'
import { posts } from '@/modules/blog'
import { projects } from '@/modules/projects'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...navLinks.map(({ href }) => href),
    ...Object.values(workshopLinks),
    ...projects.map(({ slug }) => `/projects/${slug}`),
    ...posts.map(({ slug }) => `/blog/${slug}`),
  ].map((path) => ({ url: new URL(path, site.url).href }))
}
