import type { Metadata } from 'next'
import { BlogScreen } from '@/screens/blog/BlogScreen'

export const metadata: Metadata = { title: 'Blog' }

export default function Page() {
  return <BlogScreen />
}
