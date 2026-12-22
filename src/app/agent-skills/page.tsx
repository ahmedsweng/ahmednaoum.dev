import type { Metadata } from 'next'
import { AgentSkillsScreen } from '@/screens/agent-skills/AgentSkillsScreen'

export const metadata: Metadata = {
  title: 'Agent skills',
  description: 'Skills for an agentic coding workflow, being written now.',
}

export default function Page() {
  return <AgentSkillsScreen />
}
