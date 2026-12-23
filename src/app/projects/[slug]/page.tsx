import type { Metadata } from 'next'
import { findProject, projects } from '@/modules/projects'
import { ProjectScreen } from '@/screens/project/ProjectScreen'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findProject((await params).slug)
  return { title: item?.title, description: item?.description }
}

export default async function Page({ params }: Props) {
  return <ProjectScreen slug={(await params).slug} />
}
