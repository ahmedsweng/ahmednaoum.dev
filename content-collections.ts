import { defineCollection, defineConfig } from '@content-collections/core'
import { compileMDX } from '@content-collections/mdx'
import rehypeSlug from 'rehype-slug'
import remarkGfm from 'remark-gfm'
import { z } from 'zod'

const mdxOptions = { remarkPlugins: [remarkGfm], rehypePlugins: [rehypeSlug] }

const projects = defineCollection({
  name: 'projects',
  directory: 'content/projects',
  include: '*.mdx',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.boolean().default(false),
    year: z.number().int(),
    order: z.number().default(100),
    /** Position on the home page; leave out to keep a project off it. */
    featured: z.number().int().optional(),
    role: z.string(),
    timeline: z.string(),
    stack: z.array(z.string()).default([]),
    url: z.url().optional(),
    repository: z.url().optional(),
    cover: z.string().optional(),
    /** The project's own theme colour: its drawing is inked in it. None means plain ink. */
    color: z
      .string()
      .regex(/^#[0-9a-f]{6}$/i)
      .optional(),
    content: z.string(),
  }),
  transform: async (document, context) => ({
    ...document,
    slug: document._meta.path,
    mdx: await compileMDX(context, document, mdxOptions),
  }),
})

const posts = defineCollection({
  name: 'posts',
  directory: 'content/blogs',
  include: '*.mdx',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    published: z.boolean().default(false),
    date: z.iso.date().optional(),
    content: z.string(),
  }),
  transform: async (document, context) => ({
    ...document,
    slug: document._meta.path,
    mdx: await compileMDX(context, document, mdxOptions),
  }),
})

export default defineConfig({ content: [projects, posts] })
