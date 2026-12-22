import { render, screen } from '@testing-library/react'
import { Intro } from './Intro'

it('gets out of the way when nothing can animate', () => {
  render(
    <Intro>
      <span>drawing</span>
    </Intro>,
  )

  expect(screen.queryByRole('button', { name: 'Skip intro' })).not.toBeInTheDocument()
  expect(document.documentElement.dataset.intro).toBe('done')
})
