import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectList } from './ProjectList'

const items = [
  { slug: 'a', title: 'Alpha', description: 'First', year: 2025 },
  { slug: 'b', title: 'Beta', description: 'Second', year: 2026 },
]

it('filters by year and goes back to all', async () => {
  const user = userEvent.setup()
  render(<ProjectList items={items} />)

  await user.click(screen.getByRole('button', { name: '2026' }))
  expect(screen.queryByRole('heading', { name: 'Alpha' })).not.toBeInTheDocument()
  expect(screen.getByRole('heading', { name: 'Beta' })).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: 'All' }))
  expect(screen.getByRole('heading', { name: 'Alpha' })).toBeInTheDocument()
})
